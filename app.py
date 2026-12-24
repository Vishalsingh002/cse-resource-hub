import atexit
import hashlib
import hmac
import os
import random
import secrets
import sqlite3
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from functools import wraps

from flask import (
    Flask, request, jsonify, session, send_from_directory,
    render_template, g, redirect
)
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename

# Cloudinary Library
import cloudinary
import cloudinary.uploader

# ---------------------------------------------------------------------------
# Config & .env Auto-Loader
# ---------------------------------------------------------------------------

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

# Automatically load .env file if present (for Turso & Cloudinary credentials)
_env_file = os.path.join(BASE_DIR, ".env")
if os.path.exists(_env_file):
    try:
        with open(_env_file, "r", encoding="utf-8") as _f:
            for _line in _f:
                _line = _line.strip()
                if _line and not _line.startswith("#") and "=" in _line:
                    _k, _v = _line.split("=", 1)
                    _k = _k.strip()
                    _v = _v.strip().strip("'\"")
                    if _k and _k not in os.environ:
                        os.environ[_k] = _v
    except Exception:
        pass

DB_PATH = os.path.join(BASE_DIR, "database.db")
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
MAX_FILE_BYTES = 5 * 1024 * 1024  # 5 MB per file
ALLOWED_EXTENSIONS = {"pdf", "doc", "docx", "ppt", "pptx", "jpg", "jpeg", "png", "gif", "webp"}

# Turso (Cloud SQLite) credentials
TURSO_DB_URL = os.environ.get("TURSO_DATABASE_URL")
TURSO_AUTH_TOKEN = os.environ.get("TURSO_AUTH_TOKEN")
if TURSO_DB_URL and ("your-db-name" in TURSO_DB_URL or "your_turso" in str(TURSO_AUTH_TOKEN)):
    TURSO_DB_URL = None
    TURSO_AUTH_TOKEN = None

# Cloudinary credentials
CLOUDINARY_CLOUD_NAME = os.environ.get("CLOUDINARY_CLOUD_NAME")
CLOUDINARY_API_KEY = os.environ.get("CLOUDINARY_API_KEY")
CLOUDINARY_API_SECRET = os.environ.get("CLOUDINARY_API_SECRET")
if CLOUDINARY_CLOUD_NAME and ("your_cloud_name" in CLOUDINARY_CLOUD_NAME or "your_api_key" in str(CLOUDINARY_API_KEY)):
    CLOUDINARY_CLOUD_NAME = None
    CLOUDINARY_API_KEY = None

if CLOUDINARY_CLOUD_NAME and CLOUDINARY_API_KEY:
    cloudinary.config(
        cloud_name=CLOUDINARY_CLOUD_NAME,
        api_key=CLOUDINARY_API_KEY,
        api_secret=CLOUDINARY_API_SECRET,
        secure=True,
    )

def _clean_env(name, default=""):
    return os.environ.get(name, default).strip().strip("'\"").strip()


# Firebase credentials (loaded strictly from environment variables / .env)
FIREBASE_API_KEY = _clean_env("FIREBASE_API_KEY")
FIREBASE_AUTH_DOMAIN = _clean_env("FIREBASE_AUTH_DOMAIN")
FIREBASE_PROJECT_ID = _clean_env("FIREBASE_PROJECT_ID")
FIREBASE_STORAGE_BUCKET = _clean_env("FIREBASE_STORAGE_BUCKET")
FIREBASE_MESSAGING_SENDER_ID = _clean_env("FIREBASE_MESSAGING_SENDER_ID")
FIREBASE_APP_ID = _clean_env("FIREBASE_APP_ID")
FIREBASE_MEASUREMENT_ID = _clean_env("FIREBASE_MEASUREMENT_ID")
FIREBASE_SERVICE_ACCOUNT_KEY = _clean_env("FIREBASE_SERVICE_ACCOUNT_KEY")
FIREBASE_REQUIRE_EMAIL_VERIFIED = _clean_env("FIREBASE_REQUIRE_EMAIL_VERIFIED", "0") == "1"
_FIREBASE_HAS_CREDENTIAL = False

# Initialize firebase-admin if service account exists or with project ID
try:
    import firebase_admin
    from firebase_admin import credentials as fb_credentials
    if not firebase_admin._apps:
        local_sa = os.path.join(BASE_DIR, "serviceAccountKey.json")
        if FIREBASE_SERVICE_ACCOUNT_KEY and os.path.exists(FIREBASE_SERVICE_ACCOUNT_KEY):
            cred = fb_credentials.Certificate(FIREBASE_SERVICE_ACCOUNT_KEY)
            firebase_admin.initialize_app(cred)
            _FIREBASE_HAS_CREDENTIAL = True
            print("[firebase] Initialized with custom service account")
        elif os.path.exists(local_sa):
            cred = fb_credentials.Certificate(local_sa)
            firebase_admin.initialize_app(cred)
            _FIREBASE_HAS_CREDENTIAL = True
            print("[firebase] Initialized with local serviceAccountKey.json")
        elif FIREBASE_PROJECT_ID:
            firebase_admin.initialize_app(options={"projectId": FIREBASE_PROJECT_ID})
            print(f"[firebase] Initialized with projectId: {FIREBASE_PROJECT_ID}")
except Exception as _fb_err:
    print("[firebase] Notice:", _fb_err)


def _is_email_allowed_unverified(decoded, sign_in_provider=None):
    """Allow password-authenticated pre-registered admin accounts even if Firebase email_verified is False."""
    verified_flag = decoded.get("email_verified") if "email_verified" in decoded else decoded.get("emailVerified")
    if verified_flag not in (False, "false", "False"):
        return True
    if FIREBASE_REQUIRE_EMAIL_VERIFIED:
        return False
    provider = sign_in_provider or (decoded.get("firebase") or {}).get("sign_in_provider")
    return provider == "password"


def verify_firebase_id_token_detailed(id_token):
    """Verifies a Firebase ID token and returns (email, error_summary)."""
    if not id_token:
        return None, "missing idToken"

    reasons = []

    # Method 1: Try firebase-admin SDK only if credential-backed (projectId-only fails with DefaultCredentialsError)
    if _FIREBASE_HAS_CREDENTIAL:
        try:
            import firebase_admin
            from firebase_admin import auth as fb_auth
            if firebase_admin._apps:
                decoded = fb_auth.verify_id_token(id_token, clock_skew_seconds=60)
                if decoded and decoded.get("email"):
                    if not _is_email_allowed_unverified(decoded):
                        return None, "admin email is not verified in Firebase Auth"
                    return decoded.get("email").strip().lower(), None
        except Exception as exc:
            reason = f"M1:{type(exc).__name__}"
            reasons.append(reason)
            print(f"[firebase-verify] {reason}")

    # Method 2: Cryptographic Firebase ID token verification via google-auth public certs (no API key needed)
    try:
        from google.oauth2 import id_token as google_id_token
        from google.auth.transport import requests as google_requests
        decoded = google_id_token.verify_firebase_token(
            id_token,
            google_requests.Request(),
            audience=FIREBASE_PROJECT_ID or None,
            clock_skew_in_seconds=60,
        )
        if decoded and decoded.get("email"):
            if not _is_email_allowed_unverified(decoded):
                return None, "admin email is not verified in Firebase Auth"
            return decoded.get("email").strip().lower(), None
        reasons.append("M2:missing_email")
    except Exception as exc:
        msg = str(exc).lower()
        if "expired" in msg:
            reason = "M2:token_expired"
        elif "too early" in msg:
            reason = "M2:clock_skew"
        elif "audience" in msg:
            reason = "M2:project_mismatch"
        else:
            reason = f"M2:{type(exc).__name__}"
        reasons.append(reason)
        print(f"[firebase-verify] {reason}")

    # Method 3: Google Identity Toolkit accounts:lookup (includes Referer for HTTP-referrer-restricted keys)
    if FIREBASE_API_KEY:
        try:
            import json
            import urllib.error
            import urllib.request
            from flask import has_request_context, request as flask_request
            lookup_url = f"https://identitytoolkit.googleapis.com/v1/accounts:lookup?key={FIREBASE_API_KEY}"
            post_body = json.dumps({"idToken": id_token}).encode("utf-8")
            req_headers = {"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"}
            referer = ""
            if has_request_context():
                referer = (
                    flask_request.headers.get("Origin")
                    or flask_request.headers.get("Referer")
                    or flask_request.url_root
                    or ""
                ).strip()
            if not referer and FIREBASE_AUTH_DOMAIN and "." in FIREBASE_AUTH_DOMAIN:
                referer = f"https://{FIREBASE_AUTH_DOMAIN}/"
            if referer.startswith("http"):
                if "/" not in referer.split("://", 1)[1]:
                    referer = f"{referer}/"
                req_headers["Referer"] = referer
            req = urllib.request.Request(lookup_url, data=post_body, headers=req_headers)
            with urllib.request.urlopen(req, timeout=8) as resp:
                if resp.status == 200:
                    data = json.loads(resp.read().decode("utf-8"))
                    users = data.get("users", [])
                    if users and users[0].get("email"):
                        u0 = users[0]
                        providers = [p.get("providerId") for p in u0.get("providerUserInfo", []) if isinstance(p, dict)]
                        provider = "password" if "password" in providers else (providers[0] if providers else None)
                        if not _is_email_allowed_unverified(u0, sign_in_provider=provider):
                            return None, "admin email is not verified in Firebase Auth"
                        return u0["email"].strip().lower(), None
                    reasons.append("M3:no_user")
        except urllib.error.HTTPError as exc:
            reason = f"M3:HTTP_{exc.code}"
            reasons.append(reason)
            print(f"[firebase-verify] {reason}")
        except Exception as exc:
            reason = f"M3:{type(exc).__name__}"
            reasons.append(reason)
            print(f"[firebase-verify] {reason}")

    # Method 4: Google OAuth2 tokeninfo fallback
    try:
        import json
        import urllib.request
        encoded_token = urllib.parse.quote(id_token, safe="")
        token_url = f"https://oauth2.googleapis.com/tokeninfo?id_token={encoded_token}"
        req = urllib.request.Request(token_url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
        with urllib.request.urlopen(req, timeout=8) as resp:
            if resp.status == 200:
                data = json.loads(resp.read().decode("utf-8"))
                email = data.get("email")
                aud = data.get("aud")
                if FIREBASE_PROJECT_ID and aud != FIREBASE_PROJECT_ID:
                    return None, "M4:project_mismatch"
                if not _is_email_allowed_unverified(data):
                    return None, "admin email is not verified"
                if email:
                    return email.strip().lower(), None
    except Exception as exc:
        reason = f"M4:{type(exc).__name__}"
        reasons.append(reason)
        print(f"[firebase-verify] {reason}")

    return None, (", ".join(reasons) if reasons else "verification failed")


def verify_firebase_id_token(id_token):
    """Verifies a Firebase ID token and returns normalized email or None."""
    email, _ = verify_firebase_id_token_detailed(id_token)
    return email

ADMIN_EMAIL_DEFAULT = _clean_env("ADMIN_EMAIL").lower()
ADMIN_PASSWORD_DEFAULT = _clean_env("ADMIN_PASSWORD")

MAX_LOGIN_ATTEMPTS = 5
LOCKOUT_MINUTES = 10

SEMESTERS = list(range(1, 11))

BRANCHES = [
    {"id": "all", "code": "ALL", "name": "All Branches"},
    {"id": "cse", "code": "CSE", "name": "Computer Science & Engineering"},
    {"id": "aiml", "code": "AI & ML", "name": "Artificial Intelligence & ML"},
    {"id": "ds", "code": "DS", "name": "Data Science"},
    {"id": "cs", "code": "CYS", "name": "Cyber Security"},
    {"id": "ece", "code": "ECE", "name": "Electronics & Communication"},
    {"id": "me", "code": "ME", "name": "Mechanical Engineering"},
    {"id": "ce", "code": "CE", "name": "Civil Engineering"},
    {"id": "ee", "code": "EE", "name": "Electrical Engineering"},
    {"id": "bca", "code": "BCA", "name": "Bachelor of Computer Applications"},
    {"id": "mca", "code": "MCA", "name": "Master of Computer Applications"},
]

TYPES = {
    "pyq": "Previous Year Question (PYQ)",
    "mid": "Mid Term Exam",
    "ent": "End Term Exam",
    "mft": "MFT (Mid Final Term)",
    "notes": "Notes & Study Material",
    "syl": "Syllabus",
    "tut": "Tutorials & Assignments",
    "lab": "Lab Manuals",
}

app = Flask(__name__)
_env_secret = os.environ.get("SECRET_KEY", "").strip()
if _env_secret:
    app.config["SECRET_KEY"] = _env_secret
elif os.environ.get("VERCEL") and (TURSO_AUTH_TOKEN or CLOUDINARY_API_SECRET):
    _derived = f"{TURSO_AUTH_TOKEN or ''}|{CLOUDINARY_API_SECRET or ''}|{FIREBASE_PROJECT_ID}"
    app.config["SECRET_KEY"] = hashlib.sha256(_derived.encode("utf-8")).hexdigest()
else:
    app.config["SECRET_KEY"] = secrets.token_hex(32)

app.config["MAX_CONTENT_LENGTH"] = MAX_FILE_BYTES
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = (os.environ.get("SESSION_COOKIE_SECURE", "0") == "1") or bool(os.environ.get("VERCEL"))
app.config["TEMPLATES_AUTO_RELOAD"] = True

os.makedirs(UPLOAD_DIR, exist_ok=True)
 
 
@app.errorhandler(413)
def request_entity_too_large(error):
    return jsonify({"error": "File size exceeds the 5MB limit. Please compress or choose a smaller file."}), 413


@app.before_request
def enforce_same_origin_for_admin_mutations():
    """Basic CSRF defense: verify Origin/Referer matches host on mutating admin/session API calls."""
    if request.method not in ("POST", "PUT", "PATCH", "DELETE"):
        return None
    if not request.path.startswith("/api/"):
        return None
    if not session.get("admin_id") and request.path != "/api/login":
        return None
    origin = (request.headers.get("Origin") or "").strip()
    referer = (request.headers.get("Referer") or "").strip()
    source = origin or referer
    if not source:
        return None
    try:
        src_host = urllib.parse.urlparse(source).netloc.lower()
        req_host = (request.host or "").lower()
        if src_host and req_host and src_host != req_host:
            return jsonify({"error": "Cross-site request blocked."}), 403
    except Exception:
        return jsonify({"error": "Invalid request origin."}), 403
    return None


# ---------------------------------------------------------------------------
# Turso / SQLite Compatibility Layer (Row & Dict support)
# ---------------------------------------------------------------------------

class RowWrapper(dict):
    """Supports both row['col'] and row[0] as well as dict(row)."""
    def __init__(self, columns, values):
        super().__init__(zip(columns, values))
        self._values = tuple(values)

    def __getitem__(self, item):
        if isinstance(item, int):
            return self._values[item]
        return super().__getitem__(item)


class TursoQueryResult:
    def __init__(self, res):
        self.res = res
        self._rows = []
        if res and hasattr(res, "columns") and hasattr(res, "rows"):
            cols = list(res.columns)
            for r in res.rows:
                vals = list(r) if hasattr(r, "__iter__") else [r]
                self._rows.append(RowWrapper(cols, vals))

    def fetchone(self):
        return self._rows[0] if self._rows else None

    def fetchall(self):
        return self._rows


class TursoDBWrapper:
    def __init__(self, client):
        self.client = client

    def execute(self, sql, params=None):
        if params is None:
            params = []
        elif isinstance(params, tuple):
            params = list(params)
        res = self.client.execute(sql, params)
        return TursoQueryResult(res)

    def commit(self):
        pass

    def close(self):
        # Keep client connection open for connection pooling across requests
        pass


_TURSO_CLIENT = None

def get_turso_client():
    global _TURSO_CLIENT
    if _TURSO_CLIENT is None:
        import libsql_client
        import threading
        url = TURSO_DB_URL
        if url.startswith("libsql://"):
            url = url.replace("libsql://", "https://")
        _TURSO_CLIENT = libsql_client.create_client_sync(url=url, auth_token=TURSO_AUTH_TOKEN)
        for t in threading.enumerate():
            if "libsql" in t.name.lower() or "asyncio" in t.name.lower():
                try:
                    t.daemon = True
                except Exception:
                    pass
    return _TURSO_CLIENT


def _cleanup_turso():
    global _TURSO_CLIENT
    if _TURSO_CLIENT is not None:
        try:
            _TURSO_CLIENT.close()
        except Exception:
            pass
        _TURSO_CLIENT = None


atexit.register(_cleanup_turso)


def get_db():
    if "db" not in g:
        if TURSO_DB_URL and TURSO_AUTH_TOKEN:
            client = get_turso_client()
            g.db = TursoDBWrapper(client)
        else:
            conn = sqlite3.connect(DB_PATH)
            conn.row_factory = sqlite3.Row
            try:
                conn.execute("PRAGMA foreign_keys = ON")
            except Exception:
                pass
            g.db = conn
    return g.db


# In-Memory Papers Cache (Blazing fast sub-millisecond responses)
_PAPERS_CACHE = {
    "data": None,
    "timestamp": 0
}
CACHE_TTL = 45  # 45 seconds cache TTL

def invalidate_papers_cache():
    global _PAPERS_CACHE
    _PAPERS_CACHE = {"data": None, "timestamp": 0}


@app.teardown_appcontext
def close_db(_exc):
    db = g.pop("db", None)
    if db is not None:
        db.close()


# 👉 Nayi Line 1:
_db_initialized = False
_traffic_tables_ready = False
_papers_columns_ready = False

EXCLUDED_CONTRIBUTOR_NAMES = (
    "",
    "anonymous",
    "campus community",
    "admin",
    "administrator",
    "quantum admin",
    "system",
    "official",
)

IST_TZ = timezone(timedelta(hours=5, minutes=30))


def ensure_papers_columns(db):
    """Ensure newer papers columns (like uploaded_by_admin) exist on pre-existing DBs."""
    global _papers_columns_ready
    if _papers_columns_ready:
        return
    try:
        db.execute("SELECT uploaded_by_admin FROM papers LIMIT 1")
        _papers_columns_ready = True
        return
    except Exception:
        pass
    try:
        db.execute("ALTER TABLE papers ADD COLUMN uploaded_by_admin INTEGER DEFAULT 0")
    except Exception:
        pass
    try:
        db.commit()
    except Exception:
        pass
    _papers_columns_ready = True


def ensure_traffic_tables(db):
    """Ensure visitor analytics and rate-limit tables exist even on pre-existing databases."""
    global _traffic_tables_ready
    if _traffic_tables_ready:
        return
    try:
        db.execute("SELECT 1 FROM daily_traffic LIMIT 1")
        db.execute("SELECT 1 FROM site_visitors LIMIT 1")
        db.execute("SELECT 1 FROM rate_limits LIMIT 1")
        _traffic_tables_ready = True
        return
    except Exception:
        pass

    traffic_stmts = [
        """
        CREATE TABLE IF NOT EXISTS daily_traffic (
            day TEXT PRIMARY KEY,
            page_views INTEGER DEFAULT 0,
            unique_visitors INTEGER DEFAULT 0
        );
        """,
        """
        CREATE TABLE IF NOT EXISTS site_visitors (
            visitor_hash TEXT NOT NULL,
            visit_day TEXT NOT NULL,
            last_seen TEXT NOT NULL,
            hits INTEGER DEFAULT 1,
            PRIMARY KEY (visitor_hash, visit_day)
        );
        """,
        """
        CREATE TABLE IF NOT EXISTS rate_limits (
            bucket TEXT NOT NULL,
            ip TEXT NOT NULL,
            hits INTEGER NOT NULL DEFAULT 1,
            window_start TEXT NOT NULL,
            PRIMARY KEY (bucket, ip)
        );
        """,
    ]
    for stmt in traffic_stmts:
        try:
            db.execute(stmt)
        except Exception:
            pass
    try:
        db.commit()
    except Exception:
        pass
    _traffic_tables_ready = True


def _anonymous_visitor_hash():
    ip = client_ip() or "0.0.0.0"
    ua = (request.headers.get("User-Agent") or "")[:160]
    salt = app.config.get("SECRET_KEY") or FIREBASE_PROJECT_ID or "quantum-vault-salt"
    raw = f"{ip}|{ua}|{salt}".encode("utf-8", errors="ignore")
    return hashlib.sha256(raw).hexdigest()[:24]


def init_db():
    global _db_initialized
    if _db_initialized:
        return

    db = get_db()
    # Fast-path check: If papers table already exists, ensure auxiliary tables and skip full DDL!
    try:
        db.execute("SELECT 1 FROM papers LIMIT 1")
        ensure_papers_columns(db)
        ensure_traffic_tables(db)
        _db_initialized = True
        return
    except Exception:
        pass
    statements = [
        """
        CREATE TABLE IF NOT EXISTS admins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL
        );
        """,
        """
        CREATE TABLE IF NOT EXISTS papers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            subject TEXT NOT NULL,
            code TEXT,
            semester INTEGER NOT NULL,
            type TEXT NOT NULL,
            filename TEXT NOT NULL,
            original_name TEXT NOT NULL,
            uploaded_at TEXT NOT NULL,
            branch TEXT DEFAULT 'CSE',
            contributor_name TEXT DEFAULT 'Anonymous',
            contributor_contact TEXT,
            status TEXT DEFAULT 'approved',
            downloads INTEGER DEFAULT 0,
            uploaded_by_admin INTEGER DEFAULT 0
        );
        """,
        """
        CREATE TABLE IF NOT EXISTS login_attempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ip TEXT NOT NULL,
            attempted_at TEXT NOT NULL,
            success INTEGER NOT NULL
        );
        """,
        """
        CREATE TABLE IF NOT EXISTS feedback_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category TEXT NOT NULL,
            name TEXT,
            contact TEXT,
            subject TEXT,
            branch TEXT,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        );
        """
    ]
    for stmt in statements:
        try:
            db.execute(stmt)
        except Exception as e:
            print("[setup] Table create notice:", e)

    migration_statements = [
        "ALTER TABLE papers ADD COLUMN code TEXT",
        "ALTER TABLE papers ADD COLUMN branch TEXT DEFAULT 'CSE'",
        "ALTER TABLE papers ADD COLUMN contributor_name TEXT DEFAULT 'Anonymous'",
        "ALTER TABLE papers ADD COLUMN contributor_contact TEXT",
        "ALTER TABLE papers ADD COLUMN status TEXT DEFAULT 'approved'",
        "ALTER TABLE papers ADD COLUMN downloads INTEGER DEFAULT 0",
        "ALTER TABLE papers ADD COLUMN uploaded_by_admin INTEGER DEFAULT 0",
        "ALTER TABLE feedback_requests ADD COLUMN attachment TEXT",
    ]
    for m_stmt in migration_statements:
        try:
            db.execute(m_stmt)
        except Exception:
            pass

    try:
        db.execute("UPDATE papers SET branch = 'CSE' WHERE branch IS NULL OR branch = ''")
        db.execute("UPDATE papers SET status = 'approved' WHERE status IS NULL OR status = ''")
        db.execute("UPDATE papers SET contributor_name = 'Campus Community' WHERE contributor_name IS NULL OR contributor_name = ''")
        db.execute("UPDATE papers SET downloads = 0 WHERE downloads IS NULL")
        db.commit()
    except Exception:
        pass

    if ADMIN_EMAIL_DEFAULT and ADMIN_PASSWORD_DEFAULT:
        try:
            admin_row = db.execute("SELECT * FROM admins WHERE LOWER(email) = LOWER(?)", (ADMIN_EMAIL_DEFAULT,)).fetchone()
            hashed = generate_password_hash(ADMIN_PASSWORD_DEFAULT)
            now_time = datetime.now(timezone.utc).isoformat()
            if not admin_row:
                db.execute(
                    "INSERT INTO admins (email, password_hash, created_at) VALUES (?, ?, ?)",
                    (ADMIN_EMAIL_DEFAULT, hashed, now_time),
                )
                db.commit()
                print("[setup] Initialized admin account from environment")
        except Exception as e:
            print("[setup] Admin check notice:", e)

    _db_initialized = True


# ---------------------------------------------------------------------------
# Auth helpers


# ---------------------------------------------------------------------------
# Auth helpers
# ---------------------------------------------------------------------------

def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if not session.get("admin_id"):
            return jsonify({"error": "Unauthorized"}), 401
        return fn(*args, **kwargs)
    return wrapper


def client_ip():
    """Resolve client IP without trusting spoofable X-Forwarded-For directly."""
    if os.environ.get("VERCEL"):
        v_ip = request.headers.get("X-Vercel-Forwarded-For") or request.headers.get("X-Real-IP")
        if v_ip:
            return v_ip.split(",")[0].strip()
    if os.environ.get("TRUST_PROXY") == "1":
        fwd = request.headers.get("X-Forwarded-For")
        if fwd:
            return fwd.split(",")[-1].strip()
    return request.remote_addr or "0.0.0.0"


def check_rate_limit(bucket, max_hits, window_minutes=15):
    """DB-backed sliding-window rate limiter keyed by (bucket, client_ip)."""
    ip = client_ip()
    db = get_db()
    ensure_traffic_tables(db)
    now_utc = datetime.now(timezone.utc)
    cutoff = now_utc - timedelta(minutes=window_minutes)
    row = db.execute(
        "SELECT hits, window_start FROM rate_limits WHERE bucket = ? AND ip = ?",
        (bucket, ip),
    ).fetchone()
    if row:
        r = dict(row)
        try:
            win_start = datetime.fromisoformat(r["window_start"])
            if win_start.tzinfo is None:
                win_start = win_start.replace(tzinfo=timezone.utc)
        except Exception:
            win_start = cutoff - timedelta(seconds=1)

        if win_start >= cutoff:
            if int(r["hits"]) >= max_hits:
                return False
            db.execute(
                "UPDATE rate_limits SET hits = hits + 1 WHERE bucket = ? AND ip = ?",
                (bucket, ip),
            )
            db.commit()
            return True

        db.execute(
            "UPDATE rate_limits SET hits = 1, window_start = ? WHERE bucket = ? AND ip = ?",
            (now_utc.isoformat(), bucket, ip),
        )
        db.commit()
        return True

    db.execute(
        "INSERT INTO rate_limits (bucket, ip, hits, window_start) VALUES (?, ?, 1, ?)",
        (bucket, ip, now_utc.isoformat()),
    )
    db.commit()
    return True


def is_valid_cloudinary_url(url):
    """Allow only HTTPS URLs hosted under our configured Cloudinary cloud name."""
    if not url or not CLOUDINARY_CLOUD_NAME:
        return False
    try:
        parsed = urllib.parse.urlparse(url)
        return (
            parsed.scheme == "https"
            and parsed.netloc.lower() == "res.cloudinary.com"
            and parsed.path.startswith(f"/{CLOUDINARY_CLOUD_NAME}/")
        )
    except Exception:
        return False


def is_locked_out(ip):
    db = get_db()
    cutoff = (datetime.now(timezone.utc) - timedelta(minutes=LOCKOUT_MINUTES)).isoformat()
    rows = db.execute(
        "SELECT success FROM login_attempts WHERE ip = ? AND attempted_at > ? ORDER BY attempted_at DESC",
        (ip, cutoff),
    ).fetchall()
    fail_streak = 0
    for r in rows:
        if r["success"]:
            break
        fail_streak += 1
    return fail_streak >= MAX_LOGIN_ATTEMPTS


def record_attempt(ip, success):
    db = get_db()
    db.execute(
        "INSERT INTO login_attempts (ip, attempted_at, success) VALUES (?, ?, ?)",
        (ip, datetime.now(timezone.utc).isoformat(), 1 if success else 0),
    )
    db.commit()


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


# ---------------------------------------------------------------------------
# Page routes
# ---------------------------------------------------------------------------

def get_firebase_config_dict():
    return {
        "apiKey": FIREBASE_API_KEY,
        "authDomain": FIREBASE_AUTH_DOMAIN,
        "projectId": FIREBASE_PROJECT_ID,
        "storageBucket": FIREBASE_STORAGE_BUCKET,
        "messagingSenderId": FIREBASE_MESSAGING_SENDER_ID,
        "appId": FIREBASE_APP_ID,
        "measurementId": FIREBASE_MEASUREMENT_ID,
    }


@app.route("/")
@app.route("/admin")
@app.route("/admin/")
def index():
    return render_template("index.html", firebase_config=get_firebase_config_dict())


@app.route("/api/firebase-config")
def firebase_config_api():
    return jsonify(get_firebase_config_dict())


@app.route("/static/<path:filename>")
def serve_static(filename):
    return send_from_directory(os.path.join(BASE_DIR, "static"), filename)


# ---------------------------------------------------------------------------
# Auth API
# ---------------------------------------------------------------------------

@app.route("/api/login", methods=["POST"])
def login():
    ip = client_ip()
    if is_locked_out(ip):
        return jsonify({
            "error": f"Too many failed attempts. Try again after {LOCKOUT_MINUTES} minutes."
        }), 429

    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = (data.get("password") or "").strip()
    id_token = (data.get("idToken") or "").strip()

    verified_email = None

    # 1. Firebase Auth Verification
    if id_token:
        verified_email, verify_err = verify_firebase_id_token_detailed(id_token)
        if not verified_email:
            record_attempt(ip, success=False)
            if verify_err:
                print(f"[login] Firebase verify failed: {verify_err}")
            return jsonify({"error": "Firebase authentication failed or token expired. Please try again."}), 401

    # 2. Direct Credentials Fallback
    elif email and password:
        db = get_db()
        admin = db.execute("SELECT * FROM admins WHERE LOWER(email) = LOWER(?)", (email,)).fetchone()
        if admin and check_password_hash(admin["password_hash"], password):
            verified_email = admin["email"].strip().lower()
        elif (
            not admin
            and ADMIN_EMAIL_DEFAULT
            and ADMIN_PASSWORD_DEFAULT
            and hmac.compare_digest(email, ADMIN_EMAIL_DEFAULT)
            and hmac.compare_digest(password, ADMIN_PASSWORD_DEFAULT)
        ):
            verified_email = ADMIN_EMAIL_DEFAULT
        else:
            record_attempt(ip, success=False)
            return jsonify({"error": "Invalid email or password."}), 401
    else:
        return jsonify({"error": "Authentication credentials or Firebase token required."}), 400

    # 3. Check Admin Privileges
    db = get_db()
    admin_row = db.execute("SELECT * FROM admins WHERE LOWER(email) = LOWER(?)", (verified_email.lower(),)).fetchone()

    is_authorized = bool(
        admin_row or
        (ADMIN_EMAIL_DEFAULT and verified_email.lower() == ADMIN_EMAIL_DEFAULT.lower())
    )

    if not is_authorized:
        record_attempt(ip, success=False)
        return jsonify({
            "error": f"Access restricted: '{verified_email}' is not registered as an authorized administrator."
        }), 403

    # Ensure admin record exists in DB for foreign key / ID reference
    if not admin_row:
        try:
            now_time = datetime.now(timezone.utc).isoformat()
            db.execute(
                "INSERT INTO admins (email, password_hash, created_at) VALUES (?, ?, ?)",
                (verified_email.lower(), generate_password_hash(secrets.token_hex(16)), now_time),
            )
            db.commit()
            admin_row = db.execute("SELECT * FROM admins WHERE LOWER(email) = LOWER(?)", (verified_email.lower(),)).fetchone()
        except Exception:
            pass

    admin_id = admin_row["id"] if admin_row else 1

    record_attempt(ip, success=True)
    session.clear()
    session["admin_id"] = admin_id
    session["admin_email"] = verified_email
    session.permanent = True
    return jsonify({"ok": True, "email": verified_email})


@app.route("/api/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"ok": True})


@app.route("/api/session")
def session_status():
    if session.get("admin_id"):
        return jsonify({"loggedIn": True, "email": session.get("admin_email")})
    return jsonify({"loggedIn": False})


@app.route("/api/change-password", methods=["POST"])
@admin_required
def change_password():
    data = request.get_json(silent=True) or {}
    current = data.get("current_password") or ""
    new = data.get("new_password") or ""

    if len(new) < 8:
        return jsonify({"error": "New password must be at least 8 characters."}), 400

    db = get_db()
    admin = db.execute("SELECT * FROM admins WHERE id = ?", (session["admin_id"],)).fetchone()
    if not check_password_hash(admin["password_hash"], current):
        return jsonify({"error": "Current password is incorrect."}), 401

    db.execute(
        "UPDATE admins SET password_hash = ? WHERE id = ?",
        (generate_password_hash(new), admin["id"]),
    )
    db.commit()
    return jsonify({"ok": True})


# ---------------------------------------------------------------------------
# Papers API & Public Submission
# ---------------------------------------------------------------------------

@app.route("/api/papers")
def list_papers():
    branch = request.args.get("branch", "").strip().lower()
    semester = request.args.get("semester", type=int)
    type_ = request.args.get("type", "").strip().lower()
    q = request.args.get("q", "").strip()
    status_filter = request.args.get("status", "approved").strip().lower()

    is_admin = bool(session.get("admin_id"))

    # Regular visitors can ONLY view approved papers
    if not is_admin or status_filter not in ["pending", "all", "approved"]:
        status_filter = "approved"

    query = "SELECT * FROM papers WHERE 1=1"
    params = []

    if status_filter != "all":
        query += " AND status = ?"
        params.append(status_filter)

    if branch and branch != "all":
        query += " AND LOWER(branch) = LOWER(?)"
        params.append(branch)

    if semester:
        query += " AND semester = ?"
        params.append(semester)

    if type_ and type_ in TYPES:
        query += " AND type = ?"
        params.append(type_)

    if q:
        query += " AND (title LIKE ? OR subject LIKE ? OR code LIKE ? OR contributor_name LIKE ?)"
        like = f"%{q}%"
        params.extend([like, like, like, like])

    query += " ORDER BY uploaded_at DESC"

    # In-memory cache hit check for general visitors (instant 1ms response)
    now = time.time()
    is_general_request = (not is_admin and not q and not branch and not semester and not type_)
    if is_general_request:
        if _PAPERS_CACHE["data"] is not None and (now - _PAPERS_CACHE["timestamp"]) < CACHE_TTL:
            return jsonify(_PAPERS_CACHE["data"])

    db = get_db()
    rows = db.execute(query, params).fetchall()
    papers = [dict(row) for row in rows]

    # Calculate pending count for admin badge
    pending_count = 0
    if is_admin:
        try:
            p_row = db.execute("SELECT COUNT(*) as cnt FROM papers WHERE status = 'pending'").fetchone()
            pending_count = p_row["cnt"] if p_row else 0
        except Exception:
            pending_count = 0

    payload = {
        "papers": papers,
        "types": TYPES,
        "branches": BRANCHES,
        "semesters": SEMESTERS,
        "pending_count": pending_count,
    }

    if is_general_request:
        _PAPERS_CACHE["data"] = payload
        _PAPERS_CACHE["timestamp"] = now

    return jsonify(payload)


@app.route("/api/cloudinary-sign", methods=["GET"])
def cloudinary_sign():
    if not (CLOUDINARY_CLOUD_NAME and CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET):
        return jsonify({"enabled": False})
    if not session.get("admin_id") and not check_rate_limit("cloudinary_sign", max_hits=15, window_minutes=15):
        return jsonify({"error": "Too many upload signature requests. Please wait a few minutes."}), 429
    try:
        import cloudinary.utils
        timestamp = int(time.time())
        allowed_formats = ",".join(sorted(ALLOWED_EXTENSIONS))
        params_to_sign = {
            "allowed_formats": allowed_formats,
            "folder": "quantum_hub",
            "timestamp": timestamp,
        }
        signature = cloudinary.utils.api_sign_request(params_to_sign, CLOUDINARY_API_SECRET)
        return jsonify({
            "enabled": True,
            "signature": signature,
            "timestamp": timestamp,
            "api_key": CLOUDINARY_API_KEY,
            "cloud_name": CLOUDINARY_CLOUD_NAME,
            "folder": "quantum_hub",
            "allowed_formats": allowed_formats,
        })
    except Exception as e:
        print(f"[cloudinary-sign] Error: {e}")
        return jsonify({"enabled": False, "error": "Cloud upload signature unavailable."})


@app.route("/api/upload", methods=["POST"])
def upload_paper():
    if not session.get("admin_id") and not check_rate_limit("upload", max_hits=10, window_minutes=15):
        return jsonify({"error": "Upload rate limit reached. Please try again in 15 minutes."}), 429

    # Support both JSON (from client direct upload) and standard multipart FormData
    is_json = request.is_json
    data = request.get_json(silent=True) or {} if is_json else {}

    title = (data.get("title") or request.form.get("title") or "").strip()
    subject = (data.get("subject") or request.form.get("subject") or "").strip()
    code = (data.get("code") or request.form.get("code") or "").strip() or None

    raw_sem = data.get("semester") or request.form.get("semester")
    try:
        semester = int(raw_sem) if raw_sem is not None else None
    except (ValueError, TypeError):
        semester = None

    type_ = (data.get("type") or request.form.get("type") or "").strip().lower()
    branch = (data.get("branch") or request.form.get("branch") or "CSE").strip()
    contributor_name = (data.get("contributor_name") or request.form.get("contributor_name") or "Anonymous").strip()
    contributor_contact = (data.get("contributor_contact") or request.form.get("contributor_contact") or "").strip()

    file_url = (data.get("file_url") or request.form.get("file_url") or "").strip()
    original_name = (data.get("original_name") or request.form.get("original_name") or "").strip()
    file = request.files.get("file")

    if not title or not subject or not semester or not type_:
        return jsonify({"error": "Title, Subject, Semester, and Type are required."}), 400
    if semester not in SEMESTERS:
        return jsonify({"error": "Invalid semester (must be 1 to 10)."}), 400
    if type_ not in TYPES:
        return jsonify({"error": "Invalid resource type."}), 400

    # 1. Direct Cloudinary Upload from client
    if file_url:
        if not is_valid_cloudinary_url(file_url):
            return jsonify({"error": "Invalid file URL origin. Direct uploads must use the configured cloud storage."}), 400
        stored_file_ref = file_url
        safe_name = secure_filename(original_name) if original_name else f"{secure_filename(title)[:40] or 'document'}.pdf"
        if not safe_name or not allowed_file(safe_name):
            return jsonify({"error": "Unsupported file type. Allowed: PDF, Word, PPT, Images."}), 400
    else:
        # 2. Server-side file upload fallback
        if not file or file.filename == "":
            return jsonify({"error": "A file is required."}), 400
        if not allowed_file(file.filename):
            return jsonify({"error": "Unsupported file type. Allowed: PDF, Word, PPT, Images."}), 400

        safe_name = secure_filename(file.filename)

        # Cloudinary Upload if configured
        if CLOUDINARY_CLOUD_NAME and CLOUDINARY_API_KEY:
            try:
                upload_result = cloudinary.uploader.upload(
                    file,
                    resource_type="auto",
                    folder="quantum_hub",
                    use_filename=True,
                )
                stored_file_ref = upload_result.get("secure_url")
            except Exception as e:
                print(f"[upload] Cloudinary upload failed: {e}")
                return jsonify({"error": "Cloud storage upload failed. Please try again."}), 500
        else:
            if os.environ.get("VERCEL"):
                return jsonify({
                    "error": "Cloudinary credentials missing in Vercel. Please add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in your Vercel Dashboard Settings -> Environment Variables."
                }), 500
            stored_name = f"{secrets.token_hex(8)}_{safe_name}"
            file.save(os.path.join(UPLOAD_DIR, stored_name))
            stored_file_ref = stored_name

    # Check Turso on Vercel
    if os.environ.get("VERCEL") and not (TURSO_DB_URL and TURSO_AUTH_TOKEN):
        return jsonify({
            "error": "Turso database credentials missing in Vercel. Please add TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in your Vercel Dashboard Settings -> Environment Variables."
        }), 500

    # Determine moderation status & Hall of Fame eligibility:
    # Admins publish directly live and are always excluded from Hall of Fame.
    is_admin = bool(session.get("admin_id"))
    status = "approved" if is_admin else "pending"
    uploaded_by_admin = 1 if is_admin else 0
    if is_admin:
        contributor_name = "Admin"
        contributor_contact = ""

    try:
        db = get_db()
        ensure_papers_columns(db)
        db.execute(
            """INSERT INTO papers (
                title, subject, code, semester, type, filename, original_name,
                uploaded_at, branch, contributor_name, contributor_contact, status, downloads,
                uploaded_by_admin
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)""",
            (
                title, subject, code, semester, type_, stored_file_ref, safe_name,
                datetime.now(timezone.utc).isoformat(), branch, contributor_name,
                contributor_contact, status, uploaded_by_admin
            ),
        )
        db.commit()
        invalidate_papers_cache()
    except Exception as db_err:
        print(f"[upload] Database save error: {db_err}")
        return jsonify({"error": "Could not save resource metadata. Please try again."}), 500

    if status == "approved":
        msg = "Resource published directly as Admin (excluded from Hall of Fame)."
    else:
        msg = f"Thank you, {contributor_name}! Your resource has been submitted for verification. It will appear on the hub once approved by an admin."

    return jsonify({
        "ok": True,
        "status": status,
        "uploaded_by_admin": bool(uploaded_by_admin),
        "message": msg,
        "contributor": contributor_name,
    })


@app.route("/api/contributors")
def list_contributors():
    db = get_db()
    ensure_papers_columns(db)
    placeholders = ",".join("?" for _ in EXCLUDED_CONTRIBUTOR_NAMES)
    try:
        rows = db.execute(
            f"""SELECT MAX(TRIM(contributor_name)) as contributor_name, COUNT(*) as count,
                       GROUP_CONCAT(DISTINCT branch) as branches
                FROM papers
                WHERE status = 'approved'
                  AND COALESCE(uploaded_by_admin, 0) = 0
                  AND contributor_name IS NOT NULL
                  AND LOWER(TRIM(contributor_name)) NOT IN ({placeholders})
                GROUP BY LOWER(TRIM(contributor_name))
                ORDER BY count DESC
                LIMIT 12""",
            EXCLUDED_CONTRIBUTOR_NAMES,
        ).fetchall()
        contributors = [dict(r) for r in rows]
    except Exception:
        contributors = []
    return jsonify({"contributors": contributors})


@app.route("/api/admin/hall-of-fame/remove", methods=["POST"])
@admin_required
def remove_from_hall_of_fame():
    """Remove a single contributor from Hall of Fame while keeping their papers live."""
    data = request.get_json(silent=True) or {}
    target_name = (data.get("contributor_name") or "").strip()
    if not target_name:
        return jsonify({"error": "Contributor name is required."}), 400

    db = get_db()
    ensure_papers_columns(db)
    try:
        count_row = db.execute(
            """SELECT COUNT(*) AS cnt FROM papers
               WHERE COALESCE(uploaded_by_admin, 0) = 0
                 AND contributor_name IS NOT NULL
                 AND LOWER(TRIM(contributor_name)) = LOWER(TRIM(?))""",
            (target_name,),
        ).fetchone()
        cleaned_count = int(dict(count_row).get("cnt") or 0) if count_row else 0
        if cleaned_count == 0:
            return jsonify({"error": f"'{target_name}' was not found in Hall of Fame."}), 404

        db.execute(
            """UPDATE papers
               SET contributor_name = 'Anonymous',
                   contributor_contact = NULL,
                   uploaded_by_admin = 1
               WHERE COALESCE(uploaded_by_admin, 0) = 0
                 AND contributor_name IS NOT NULL
                 AND LOWER(TRIM(contributor_name)) = LOWER(TRIM(?))""",
            (target_name,),
        )
        db.commit()
        invalidate_papers_cache()
        return jsonify({
            "ok": True,
            "removed_name": target_name,
            "cleaned": cleaned_count,
            "message": f"Removed '{target_name}' from Hall of Fame ({cleaned_count} paper(s) kept live).",
        })
    except Exception as exc:
        print(f"[hall-of-fame] Remove failed: {exc}")
        return jsonify({"error": "Failed to remove contributor."}), 500


# ---------------------------------------------------------------------------
# Admin Moderation API
# ---------------------------------------------------------------------------

def _extract_cloudinary_public_id(url):
    """Extract (public_id, resource_type) from a Cloudinary delivery URL."""
    if not is_valid_cloudinary_url(url):
        return None, None
    try:
        parsed = urllib.parse.urlparse(url)
        parts = parsed.path.strip("/").split("/")
        # Expected: <cloud>/<resource_type>/upload/[v12345/]<folder>/<name.ext>
        if len(parts) < 5 or parts[2] != "upload":
            return None, None
        resource_type = parts[1]
        rest = parts[3:]
        if rest and rest[0].startswith("fl_"):
            rest = rest[1:]
        if rest and rest[0].startswith("v") and rest[0][1:].isdigit():
            rest = rest[1:]
        if not rest:
            return None, None
        joined = "/".join(rest)
        public_id = joined.rsplit(".", 1)[0] if resource_type != "raw" and "." in joined else joined
        return public_id, resource_type
    except Exception:
        return None, None


def _remove_local_file(filename):
    """Remove a locally stored file or its corresponding Cloudinary asset."""
    if not filename:
        return
    if filename.startswith(("http://", "https://")):
        if CLOUDINARY_CLOUD_NAME and CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET:
            pub_id, res_type = _extract_cloudinary_public_id(filename)
            if pub_id:
                try:
                    cloudinary.uploader.destroy(pub_id, resource_type=res_type or "image")
                except Exception as exc:
                    print(f"[storage] Cloudinary destroy notice: {exc}")
        return
    file_path = os.path.join(UPLOAD_DIR, filename)
    if os.path.exists(file_path):
        try:
            os.remove(file_path)
        except Exception:
            pass


@app.route("/api/visit", methods=["POST"])
def record_visit():
    """Privacy-friendly anonymous page visit beacon (hashes IP+UA, stores zero PII)."""
    if session.get("admin_id"):
        return jsonify({"ok": True, "skipped": "admin"})

    db = get_db()
    ensure_traffic_tables(db)

    now_utc = datetime.now(timezone.utc)
    now_iso = now_utc.isoformat()
    today_ist = now_utc.astimezone(IST_TZ).strftime("%Y-%m-%d")
    v_hash = _anonymous_visitor_hash()

    try:
        cur = db.execute(
            """INSERT INTO site_visitors (visitor_hash, visit_day, last_seen, hits)
               VALUES (?, ?, ?, 1)
               ON CONFLICT(visitor_hash, visit_day) DO UPDATE SET
                   last_seen = excluded.last_seen,
                   hits = COALESCE(site_visitors.hits, 0) + 1""",
            (v_hash, today_ist, now_iso),
        )
        # Fallback check for Turso wrapper without changes/rowcount: read hits == 1
        h_row = db.execute(
            "SELECT hits FROM site_visitors WHERE visitor_hash = ? AND visit_day = ?",
            (v_hash, today_ist),
        ).fetchone()
        is_new_today = bool(h_row and int(dict(h_row).get("hits") or 0) == 1)

        db.execute(
            """INSERT INTO daily_traffic (day, page_views, unique_visitors)
               VALUES (?, 1, ?)
               ON CONFLICT(day) DO UPDATE SET
                   page_views = COALESCE(daily_traffic.page_views, 0) + 1,
                   unique_visitors = COALESCE(daily_traffic.unique_visitors, 0) + ?""",
            (today_ist, 1 if is_new_today else 0, 1 if is_new_today else 0),
        )

        # Periodically prune old visitor hashes (~2% of requests) to minimize DB round-trips
        if random.random() < 0.02:
            cutoff_day = (now_utc.astimezone(IST_TZ) - timedelta(days=30)).strftime("%Y-%m-%d")
            db.execute("DELETE FROM site_visitors WHERE visit_day < ?", (cutoff_day,))
        db.commit()
    except Exception:
        pass

    return jsonify({"ok": True})


@app.route("/api/admin/overview")
@admin_required
def admin_overview():
    db = get_db()
    ensure_papers_columns(db)
    ensure_traffic_tables(db)
    stats = {
        "approved_count": 0,
        "pending_count": 0,
        "admin_uploads_count": 0,
        "student_uploads_count": 0,
        "unique_subjects": 0,
        "active_branches": 0,
        "cloudinary_count": 0,
        "local_count": 0,
        "requests_count": 0,
        "dmca_count": 0,
        "total_downloads": 0,
        "total_admins": 0,
    }
    try:
        row = db.execute(
            """SELECT
                SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) AS approved_count,
                SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_count,
                SUM(CASE WHEN status = 'approved' AND COALESCE(uploaded_by_admin, 0) = 1 THEN 1 ELSE 0 END) AS admin_uploads_count,
                SUM(CASE WHEN status = 'approved' AND COALESCE(uploaded_by_admin, 0) = 0 THEN 1 ELSE 0 END) AS student_uploads_count,
                COUNT(DISTINCT CASE WHEN status = 'approved' AND subject IS NOT NULL AND TRIM(subject) != '' THEN LOWER(TRIM(subject)) END) AS unique_subjects,
                COUNT(DISTINCT CASE WHEN status = 'approved' AND branch IS NOT NULL AND TRIM(branch) != '' THEN UPPER(TRIM(branch)) END) AS active_branches,
                SUM(CASE WHEN filename LIKE 'http%' THEN 1 ELSE 0 END) AS cloudinary_count,
                SUM(CASE WHEN filename NOT LIKE 'http%' THEN 1 ELSE 0 END) AS local_count,
                COALESCE(SUM(CASE WHEN status = 'approved' THEN COALESCE(downloads, 0) ELSE 0 END), 0) AS total_downloads
               FROM papers"""
        ).fetchone()
        if row:
            r_dict = dict(row)
            for k in (
                "approved_count", "pending_count", "admin_uploads_count",
                "student_uploads_count", "unique_subjects", "active_branches",
                "cloudinary_count", "local_count", "total_downloads",
            ):
                stats[k] = int(r_dict.get(k) or 0)
    except Exception:
        pass

    try:
        adm_row = db.execute("SELECT COUNT(*) AS cnt FROM admins").fetchone()
        if adm_row:
            stats["total_admins"] = int(dict(adm_row).get("cnt") or 0)
    except Exception:
        pass

    try:
        req_row = db.execute(
            """SELECT
                COUNT(*) AS requests_count,
                SUM(CASE WHEN category = 'dmca_takedown' THEN 1 ELSE 0 END) AS dmca_count
               FROM feedback_requests"""
        ).fetchone()
        if req_row:
            rq = dict(req_row)
            stats["requests_count"] = int(rq.get("requests_count") or 0)
            stats["dmca_count"] = int(rq.get("dmca_count") or 0)
    except Exception:
        pass

    type_breakdown = []
    try:
        type_rows = db.execute(
            """SELECT LOWER(TRIM(type)) AS type_key, COUNT(*) AS cnt
               FROM papers WHERE status = 'approved'
               GROUP BY LOWER(TRIM(type))
               ORDER BY cnt DESC"""
        ).fetchall()
        for r in type_rows:
            rd = dict(r)
            tk = rd.get("type_key") or "pyq"
            type_breakdown.append({
                "type": tk,
                "label": TYPES.get(tk, tk.upper()),
                "count": int(rd.get("cnt") or 0),
            })
    except Exception:
        pass

    semester_breakdown = []
    try:
        sem_rows = db.execute(
            """SELECT semester, COUNT(*) AS cnt
               FROM papers WHERE status = 'approved'
               GROUP BY semester"""
        ).fetchall()
        sem_map = {int(dict(r)["semester"]): int(dict(r)["cnt"] or 0) for r in sem_rows if dict(r).get("semester") is not None}
        for sem_num in SEMESTERS:
            semester_breakdown.append({"semester": sem_num, "count": sem_map.get(sem_num, 0)})
    except Exception:
        pass

    recent_uploads = []
    try:
        rec_rows = db.execute(
            """SELECT id, title, subject, code, branch, semester, type,
                      contributor_name, COALESCE(uploaded_by_admin, 0) AS uploaded_by_admin,
                      status, COALESCE(downloads, 0) AS downloads, uploaded_at, filename, original_name
               FROM papers
               ORDER BY uploaded_at DESC
               LIMIT 6"""
        ).fetchall()
        recent_uploads = [dict(r) for r in rec_rows]
    except Exception:
        pass

    recent_requests = []
    try:
        rr_rows = db.execute(
            """SELECT id, category, name, contact, subject, branch, message, attachment, created_at
               FROM feedback_requests
               ORDER BY created_at DESC
               LIMIT 5"""
        ).fetchall()
        recent_requests = [dict(r) for r in rr_rows]
    except Exception:
        pass

    now_utc = datetime.now(timezone.utc)
    today_ist = now_utc.astimezone(IST_TZ).strftime("%Y-%m-%d")
    active_cutoff = (now_utc - timedelta(minutes=15)).isoformat()
    traffic = {
        "active_now": 0,
        "today_visitors": 0,
        "today_views": 0,
        "total_visitors": 0,
        "total_views": 0,
        "peak_day": None,
        "peak_visitors": 0,
        "avg_views_per_visitor": 0.0,
        "daily_series": [],
    }
    try:
        act_row = db.execute(
            "SELECT COUNT(DISTINCT visitor_hash) AS cnt FROM site_visitors WHERE last_seen >= ?",
            (active_cutoff,),
        ).fetchone()
        if act_row:
            traffic["active_now"] = int(dict(act_row).get("cnt") or 0)

        tot_row = db.execute(
            "SELECT COALESCE(SUM(unique_visitors), 0) AS uv, COALESCE(SUM(page_views), 0) AS pv FROM daily_traffic"
        ).fetchone()
        if tot_row:
            td = dict(tot_row)
            traffic["total_visitors"] = int(td.get("uv") or 0)
            traffic["total_views"] = int(td.get("pv") or 0)
            if traffic["total_visitors"] > 0:
                traffic["avg_views_per_visitor"] = round(traffic["total_views"] / traffic["total_visitors"], 1)

        days_list = [
            (now_utc.astimezone(IST_TZ) - timedelta(days=offset)).strftime("%Y-%m-%d")
            for offset in range(6, -1, -1)
        ]
        rows = db.execute(
            "SELECT day, page_views, unique_visitors FROM daily_traffic WHERE day >= ? ORDER BY day ASC",
            (days_list[0],),
        ).fetchall()
        day_map = {dict(r)["day"]: dict(r) for r in rows}

        for d in days_list:
            rec = day_map.get(d, {})
            v = int(rec.get("unique_visitors") or 0)
            pv = int(rec.get("page_views") or 0)
            traffic["daily_series"].append({"day": d, "visitors": v, "views": pv})
            if d == today_ist:
                traffic["today_visitors"] = v
                traffic["today_views"] = pv
            if v > traffic["peak_visitors"]:
                traffic["peak_visitors"] = v
                traffic["peak_day"] = d
    except Exception:
        pass

    recent_attempts = []
    try:
        attempt_rows = db.execute(
            "SELECT ip, attempted_at, success FROM login_attempts ORDER BY attempted_at DESC LIMIT 10"
        ).fetchall()
        recent_attempts = [dict(a) for a in attempt_rows]
    except Exception:
        pass

    system_health = {
        "database": "Turso Cloud" if (TURSO_DB_URL and TURSO_AUTH_TOKEN) else "Local SQLite",
        "storage": "Cloudinary CDN" if (CLOUDINARY_CLOUD_NAME and CLOUDINARY_API_KEY) else "Local Storage",
        "auth": "Firebase Admin SDK" if _FIREBASE_HAS_CREDENTIAL else "Firebase Public Certs",
        "cache_ttl": f"{CACHE_TTL}s",
    }

    return jsonify({
        "stats": stats,
        "traffic": traffic,
        "type_breakdown": type_breakdown,
        "semester_breakdown": semester_breakdown,
        "recent_uploads": recent_uploads,
        "recent_requests": recent_requests,
        "recent_attempts": recent_attempts,
        "system_health": system_health,
    })


@app.route("/api/admin/pending")
@admin_required
def get_pending_papers():
    db = get_db()
    rows = db.execute("SELECT * FROM papers WHERE status = 'pending' ORDER BY uploaded_at DESC").fetchall()
    return jsonify({"papers": [dict(r) for r in rows]})


@app.route("/api/admin/approve/<int:paper_id>", methods=["POST"])
@admin_required
def approve_paper(paper_id):
    db = get_db()
    db.execute("UPDATE papers SET status = 'approved' WHERE id = ?", (paper_id,))
    db.commit()
    invalidate_papers_cache()
    return jsonify({"ok": True, "message": "Resource approved and published!"})


@app.route("/api/admin/reject/<int:paper_id>", methods=["POST"])
@admin_required
def reject_paper(paper_id):
    db = get_db()
    paper = db.execute("SELECT * FROM papers WHERE id = ?", (paper_id,)).fetchone()
    if not paper:
        return jsonify({"error": "Resource not found."}), 404

    _remove_local_file(paper["filename"])
    db.execute("DELETE FROM papers WHERE id = ?", (paper_id,))
    db.commit()
    invalidate_papers_cache()
    return jsonify({"ok": True, "message": "Submission rejected and removed."})


@app.route("/api/admin/bulk-action", methods=["POST"])
@admin_required
def bulk_moderation_action():
    data = request.get_json(silent=True) or {}
    action = (data.get("action") or "").strip().lower()
    raw_ids = data.get("ids") or []
    try:
        ids = [int(i) for i in raw_ids]
    except (TypeError, ValueError):
        return jsonify({"error": "Invalid paper IDs."}), 400

    if action not in ("approve", "reject") or not ids:
        return jsonify({"error": "Valid action and at least one ID are required."}), 400

    db = get_db()
    placeholders = ",".join("?" for _ in ids)
    if action == "approve":
        db.execute(f"UPDATE papers SET status = 'approved' WHERE id IN ({placeholders})", ids)
    else:
        rows = db.execute(f"SELECT filename FROM papers WHERE id IN ({placeholders})", ids).fetchall()
        for r in rows:
            _remove_local_file(r["filename"])
        db.execute(f"DELETE FROM papers WHERE id IN ({placeholders})", ids)

    db.commit()
    invalidate_papers_cache()
    return jsonify({"ok": True, "count": len(ids), "action": action})


@app.route("/api/papers/<int:paper_id>", methods=["PUT"])
@admin_required
def update_paper(paper_id):
    db = get_db()
    paper = db.execute("SELECT * FROM papers WHERE id = ?", (paper_id,)).fetchone()
    if not paper:
        return jsonify({"error": "Not found."}), 404

    paper_dict = dict(paper)
    data = request.get_json(silent=True) or {}
    title = (data.get("title") or "").strip()
    subject = (data.get("subject") or "").strip()
    code = (data.get("code") or "").strip() or None
    branch = (data.get("branch") or paper_dict.get("branch") or "CSE").strip()
    contributor_name = (data.get("contributor_name") or paper_dict.get("contributor_name") or "Anonymous").strip()
    semester = data.get("semester")
    type_ = data.get("type")

    try:
        semester = int(semester)
    except (TypeError, ValueError):
        semester = None

    if not title or not subject or not semester or not type_:
        return jsonify({"error": "All fields are required."}), 400
    if semester not in SEMESTERS:
        return jsonify({"error": "Invalid semester."}), 400
    if type_ not in TYPES:
        return jsonify({"error": "Invalid resource type."}), 400

    db.execute(
        """UPDATE papers SET title = ?, subject = ?, code = ?, semester = ?, type = ?, branch = ?, contributor_name = ?
           WHERE id = ?""",
        (title, subject, code, semester, type_, branch, contributor_name, paper_id),
    )
    db.commit()
    invalidate_papers_cache()
    return jsonify({"ok": True})


@app.route("/api/papers/<int:paper_id>", methods=["DELETE"])
@admin_required
def delete_paper(paper_id):
    db = get_db()
    paper = db.execute("SELECT * FROM papers WHERE id = ?", (paper_id,)).fetchone()
    if not paper:
        return jsonify({"error": "Not found."}), 404

    _remove_local_file(paper["filename"])
    db.execute("DELETE FROM papers WHERE id = ?", (paper_id,))
    db.commit()
    invalidate_papers_cache()
    return jsonify({"ok": True})


# ---------------------------------------------------------------------------
# Feedback, Resource Requests & DMCA Notices
# ---------------------------------------------------------------------------

@app.route("/api/feedback", methods=["POST"])
def submit_feedback():
    if not session.get("admin_id") and not check_rate_limit("feedback", max_hits=8, window_minutes=15):
        return jsonify({"error": "Too many requests submitted. Please wait 15 minutes before submitting again."}), 429

    if request.is_json:
        data = request.get_json(silent=True) or {}
    else:
        data = request.form.to_dict()

    category = (data.get("category") or "feedback").strip()
    message = (data.get("message") or "").strip()
    name = (data.get("name") or "Anonymous").strip()
    contact = (data.get("contact") or "").strip()
    subject = (data.get("subject") or "").strip()
    branch = (data.get("branch") or "").strip()

    if not message:
        return jsonify({"error": "Message or details are required."}), 400

    attachment_ref = None
    if "file" in request.files:
        file = request.files["file"]
        if file and file.filename:
            if not allowed_file(file.filename):
                return jsonify({"error": "Unsupported attachment type."}), 400
            safe_name = secure_filename(file.filename)
            if CLOUDINARY_CLOUD_NAME and CLOUDINARY_API_KEY:
                try:
                    res = cloudinary.uploader.upload(
                        file,
                        folder="academic_archive_requests",
                        resource_type="auto"
                    )
                    attachment_ref = res.get("secure_url")
                except Exception:
                    pass
            if not attachment_ref:
                if os.environ.get("VERCEL"):
                    return jsonify({"error": "Cloud attachment upload failed. Please try again without an attachment."}), 500
                stored_name = f"req_{secrets.token_hex(6)}_{safe_name}"
                file.save(os.path.join(UPLOAD_DIR, stored_name))
                attachment_ref = stored_name

    db = get_db()
    db.execute(
        """INSERT INTO feedback_requests (category, name, contact, subject, branch, message, attachment, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
        (category, name, contact, subject, branch, message, attachment_ref, datetime.now(timezone.utc).isoformat()),
    )
    db.commit()
    return jsonify({"ok": True, "message": "Thank you! Your request/notice has been submitted."})


@app.route("/api/admin/feedback", methods=["GET"])
@admin_required
def list_feedback():
    db = get_db()
    rows = db.execute("SELECT * FROM feedback_requests ORDER BY created_at DESC LIMIT 50").fetchall()
    return jsonify({"feedback": [dict(r) for r in rows]})


@app.route("/api/admin/feedback/<int:item_id>", methods=["DELETE"])
@admin_required
def delete_feedback(item_id):
    db = get_db()
    row = db.execute("SELECT attachment FROM feedback_requests WHERE id = ?", (item_id,)).fetchone()
    if row and dict(row).get("attachment"):
        _remove_local_file(dict(row)["attachment"])
    db.execute("DELETE FROM feedback_requests WHERE id = ?", (item_id,))
    db.commit()
    return jsonify({"ok": True})


# ---------------------------------------------------------------------------
# Direct Download
# ---------------------------------------------------------------------------

@app.route("/api/download/<int:paper_id>")
def download_paper(paper_id):
    db = get_db()
    cur = db.execute("SELECT filename, original_name, title, status FROM papers WHERE id = ?", (paper_id,))
    paper = cur.fetchone()
    if not paper:
        return jsonify({"error": "Resource not found"}), 404

    paper_dict = dict(paper)
    if paper_dict.get("status") != "approved" and not session.get("admin_id"):
        return jsonify({"error": "Resource is pending verification and unavailable for download."}), 403

    try:
        db.execute("UPDATE papers SET downloads = COALESCE(downloads, 0) + 1 WHERE id = ?", (paper_id,))
        db.commit()
    except Exception:
        pass

    file_url = paper_dict["filename"]

    if file_url.startswith(("http://", "https://")):
        if not is_valid_cloudinary_url(file_url):
            return jsonify({"error": "Invalid external download origin."}), 400
        if "/upload/" in file_url and "fl_attachment" not in file_url:
            file_url = file_url.replace("/upload/", "/upload/fl_attachment/")
        return redirect(file_url)

    safe_download_name = paper_dict.get("original_name") or f"{paper_dict['title']}.pdf"
    return send_from_directory(UPLOAD_DIR, file_url, as_attachment=True, download_name=safe_download_name)


@app.route("/uploads/<path:filename>")
def get_upload(filename):
    # Prevent open redirect and block unapproved/unindexed/private request files for non-admins
    if "://" in filename or filename.startswith("//"):
        return jsonify({"error": "Invalid file path."}), 400

    is_admin = bool(session.get("admin_id"))
    if not is_admin:
        if filename.startswith("req_"):
            return jsonify({"error": "Unauthorized"}), 403
        db = get_db()
        row = db.execute("SELECT status FROM papers WHERE filename = ?", (filename,)).fetchone()
        if not row or dict(row).get("status") != "approved":
            return jsonify({"error": "Resource unavailable."}), 403

    return send_from_directory(UPLOAD_DIR, filename, as_attachment=False)


# ---------------------------------------------------------------------------
# Entrypoint
# ---------------------------------------------------------------------------

with app.app_context():
    init_db()

if __name__ == "__main__":
    import signal
    import sys

    def _sig_handler(sig, frame):
        try:
            signal.set_wakeup_fd(-1)
        except Exception:
            pass
        print("\n* Server stopped cleanly.")
        sys.exit(0)

    try:
        signal.signal(signal.SIGINT, _sig_handler)
    except Exception:
        pass

    try:
        app.run(debug=False, use_reloader=False, port=5000, threaded=True)
    except (KeyboardInterrupt, SystemExit):
        print("\n* Server stopped cleanly.")