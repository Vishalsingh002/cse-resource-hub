# Academic Resource Hub — Multi-Branch University Portal

A full-stack university academic archive built with **Flask + SQLite / Turso + Vanilla JS + Cloudinary + Firebase Auth**.
Students across all departments and branches can browse, search, preview, and download previous year question papers (PYQs), mid-term/end-term papers, notes, syllabi, tutorials, and lab manuals — completely free with no login required.

Any student can contribute study resources with their name credited on the platform, while moderation, edits, and deletions are strictly restricted to authorized administrators.

---

## Features

- **Multi-Department Folder Explorer** — Clean hierarchical directory across Engineering, Computer Applications, Diploma, Management, Commerce, Sciences, Humanities, Agriculture, Media, Health Sciences, Hospitality, and Law (supporting Semesters 1–10).
- **Instant Live Search** — Real-time filtering by title, subject name, subject code, branch, or contributor (`Ctrl + K` / `/` shortcut).
- **Open Community Contributions** — Students can upload PDFs, Word docs, PowerPoints, and images without creating an account; submissions enter a moderation queue before going live.
- **Campus Hall of Fame** — Public leaderboard recognizing top student contributors and the departments they support.
- **Missing Paper Requests & DMCA Takedown Desk** — Built-in request/report and copyright takedown submission forms with optional sample attachments.
- **Executive Admin Command Console** — Dedicated SaaS-style moderation workspace featuring:
  - **Overview Dashboard** with live KPIs, pending queue snapshot, top downloaded resources, branch coverage breakdown, and system health status.
  - **Privacy-Friendly Traffic Telemetry** displaying active visitors (15m), today's unique visitors & views, all-time totals, and a 7-day trend chart without storing raw IPs or personal tracking data.
  - **Pending Queue** with search, multi-select bulk approve/reject, metadata editing, and an in-portal PDF/image inspector (with zoom & rotation controls).
  - **Manage Library** table view to search, filter, inspect, edit, or remove live resources.
  - **Security & Audit** tab with password updates, strength indicator, and recent login attempt telemetry.
- **Security & Rate Limiting** — Rate-limited login lockouts, upload/feedback/signing rate limits, strict Cloudinary origin validation on direct upload URLs, pending-resource download protection, and Werkzeug password hashing.
- **Responsive Dark UI** — Fluid typography and layouts tuned for laptops, tablets, and phones of all screen sizes.

---

## Project Structure

```text
cse-resource-hub/
├── app.py                         # Flask backend: APIs, moderation, traffic telemetry, auth
├── requirements.txt               # Python dependencies
├── vercel.json                    # Vercel serverless deployment configuration
├── wsgi_pythonanywhere_example.py # Example WSGI config for PythonAnywhere
├── LICENSE                        # MIT License
├── README.md                      # Project documentation
├── uploads/                       # Local upload storage (gitignored)
├── templates/
│   └── index.html                 # Main SPA template & modals
└── static/
    ├── style.css                  # Responsive dark theme & Admin Console styles
    ├── script.js                  # Frontend explorer, search, upload & admin engine
    ├── logo.png                   # Portal logo
    └── quantum_logo.png           # Favicon / header icon
```

---

## Getting Started (Localhost)

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Configure environment variables (optional)
Create a `.env` file in the project root (never commit `.env` to Git):

```env
SECRET_KEY=replace-with-a-long-random-secret
ADMIN_EMAIL=admin@example.edu
ADMIN_PASSWORD=replace-with-a-strong-password
SESSION_COOKIE_SECURE=0

# Optional: Turso Cloud SQLite (leave unset to use local database.db)
# TURSO_DATABASE_URL=libsql://your-db-name.turso.io
# TURSO_AUTH_TOKEN=your-turso-token

# Optional: Cloudinary CDN (leave unset to store files locally in uploads/)
# CLOUDINARY_CLOUD_NAME=your-cloud-name
# CLOUDINARY_API_KEY=your-api-key
# CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Run the development server
```bash
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

---

## API Reference

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/papers` | Public | List approved resources with optional filters |
| `POST` | `/api/upload` | Public | Submit a resource (students enter pending queue; admins publish live) |
| `GET` | `/api/cloudinary-sign` | Public | Generate signed upload parameters when Cloudinary is enabled (rate-limited) |
| `GET` | `/api/contributors` | Public | Top contributors leaderboard |
| `GET` | `/api/download/<id>` | Public | Download approved resource & increment counter (`403` if pending) |
| `POST` | `/api/feedback` | Public | Submit missing paper request, issue report, or DMCA notice |
| `POST` | `/api/visit` | Public | Anonymous hashed page-visit telemetry beacon |
| `GET` | `/api/session` | Public | Check current admin authentication status |
| `POST` | `/api/login` | Public | Admin sign-in (supports credentials or Firebase ID token; rate-limited) |
| `POST` | `/api/logout` | Public | Clear admin session |
| `GET` | `/api/admin/overview` | Admin | Live KPIs, traffic telemetry, system health, and recent auth audit log |
| `GET` | `/api/admin/pending` | Admin | View pending moderation queue |
| `POST` | `/api/admin/approve/<id>` | Admin | Approve and publish a pending submission |
| `POST` | `/api/admin/reject/<id>` | Admin | Reject and remove a pending submission |
| `POST` | `/api/admin/bulk-action` | Admin | Batch approve or reject selected pending items |
| `PUT` | `/api/papers/<id>` | Admin | Update paper metadata |
| `DELETE` | `/api/papers/<id>` | Admin | Permanently delete a resource |
| `GET` | `/api/admin/feedback` | Admin | List student requests and DMCA notices |
| `DELETE` | `/api/admin/feedback/<id>` | Admin | Mark a request/notice as resolved |
| `POST` | `/api/change-password` | Admin | Update administrator password |

---

## Security Practices

- Keep `.env`, `database.db`, `serviceAccountKey.json`, and `uploads/` out of version control (already configured in `.gitignore`).
- Always set strong, unique values for `SECRET_KEY`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in your hosting environment variables before deploying.
- Enable `SESSION_COOKIE_SECURE=1` when serving over HTTPS (automatically enabled on Vercel).

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
