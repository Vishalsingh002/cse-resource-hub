<div align="center">

<img src="static/quantum_logo.png" alt="Quantum Academic Archive Logo" width="72" />

# Quantum University Academic Archive

**An open-access, community-driven digital library of semester Previous Year Question Papers (PYQs), exam guides, syllabi, lab manuals, and curated study notes.**

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.0.3-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](LICENSE)

[![GitHub Stars](https://img.shields.io/github/stars/Vishalsingh002/cse-resource-hub?style=social)](https://github.com/Vishalsingh002/cse-resource-hub/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/Vishalsingh002/cse-resource-hub?style=social)](https://github.com/Vishalsingh002/cse-resource-hub/network/members)
[![GitHub Issues](https://img.shields.io/github/issues/Vishalsingh002/cse-resource-hub?style=social)](https://github.com/Vishalsingh002/cse-resource-hub/issues)

[Report a Bug](https://github.com/Vishalsingh002/cse-resource-hub/issues/new) · [Request a Paper](https://github.com/Vishalsingh002/cse-resource-hub/issues/new) · [Contribute](https://github.com/Vishalsingh002/cse-resource-hub/pulls) · [License](LICENSE)

</div>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [Supported Resource Categories](#supported-resource-categories)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Setup](#local-setup)
- [Public API](#public-api)
- [Contributing](#contributing)
- [Maintainer](#maintainer)
- [License](#license)

---

## About the Project

Students often struggle to find organized past semester question papers and reliable study notes across scattered messaging groups. **Quantum University Academic Archive** solves this with a fast, distraction-free, zero-login academic portal where anyone can browse by department, program, semester, and subject — and download materials in a single click.

---

## Key Features

- **Department & Program Directory** — Clean folder explorer spanning Engineering, Computer Applications, Diploma, Management, Commerce & Finance, Sciences, Humanities, Agriculture, Media Studies, Health Sciences, Hospitality, and Law (Semesters 1–10).
- **Real-Time Search** — Instant filtering by resource title, subject name, subject code, branch, or contributor (`Ctrl + K` or `/` shortcut).
- **Browser Preview & 1-Click Downloads** — Preview PDFs and images directly or download PDF, DOC/DOCX, PPT/PPTX, and image resources effortlessly.
- **Open Community Contributions** — Students can share authentic notes and past papers without creating an account and receive public credit.
- **Campus Hall of Fame** — Student-only leaderboard celebrating top campus contributors (official admin direct uploads are automatically excluded).
- **Admin Moderation & Analytics Console (Glassy V2)** — GPU-optimized dark frosted-glass console (student portal stays lightweight) with a hero downloads card, chunky 7-day traffic bar chart (`Visitors` / `Views` toggle), SVG circular branch progress rings, quick control toggles, direct admin publishing (bypasses pending queue & Hall of Fame), one-by-one Hall of Fame removal, paginated library management, category/semester/branch breakdowns, pending queue review, requests & DMCA inbox, recent activity feed, and login audit log.
- **Security Hardening** — Session-protected admin routes, CSRF origin validation on mutating API calls, restricted Cloudinary upload signatures (`allowed_formats`), download origin validation, login lockout & rate limiting, parameterized SQL queries, and automatic Cloudinary/local asset cleanup on delete/reject.
- **Missing Paper Requests & Academic Fair Use** — Dedicated request forms for missing PYQs, study notes, broken link reports, and fair-use takedown requests.
- **Responsive Dark Interface** — Fluid typography and layouts tailored for laptops, tablets, and phones of all screen sizes.

---

## Supported Resource Categories

| Category | Code | Description |
|---|---|---|
| **Previous Year Questions** | `PYQ` | Archived semester examination question papers |
| **Mid-Term Exams** | `MID` | Sessional & mid-semester examination papers |
| **Mid Final Term** | `MFT` | MFT assessment papers |
| **End-Term Exams** | `ENT` | Final semester university question papers |
| **Notes & Slides** | `NOTES` | Lecture notes, handouts, and revision summaries |
| **Syllabus Guides** | `SYL` | Official course curriculum & syllabus PDFs |
| **Tutorials & Assignments** | `TUT` | Practice sheets and course assignments |
| **Lab Manuals** | `LAB` | Practical manuals and lab record references |

---

## How It Works

```mermaid
flowchart LR
    A["Student Visits Portal"] --> B["Browse Folder Tree or Live Search"]
    B --> C["Select Branch -> Semester -> Subject -> Category"]
    C --> D["Preview in Browser or 1-Click Download"]
    A --> E["Contribute Paper / Notes"]
    E --> F["Quality Check & Publishing"]
    F --> C
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | [Python](https://www.python.org/), [Flask](https://flask.palletsprojects.com/), [Werkzeug](https://werkzeug.palletsprojects.com/), [Gunicorn](https://gunicorn.org/) |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Database** | [SQLite](https://www.sqlite.org/) / [Turso](https://turso.tech/) |
| **Authentication** | [Firebase Auth](https://firebase.google.com/docs/auth) (Admin Console) |
| **Media CDN** | [Cloudinary](https://cloudinary.com/) |
| **Typography** | [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## Project Structure

```text
cse-resource-hub/
├── app.py                         # Flask application & public API routes
├── requirements.txt               # Python dependencies
├── vercel.json                    # Vercel deployment configuration
├── LICENSE                        # MIT License
├── README.md                      # Project documentation
├── templates/
│   └── index.html                 # Main web portal template
└── static/
    ├── style.css                  # Responsive dark theme & component styles
    ├── script.js                  # Folder explorer, search & upload engine
    ├── logo.png                   # Portal emblem
    └── quantum_logo.png           # Portal icon / favicon
```

---

## Local Setup

### Prerequisites
- [Python 3.10+](https://www.python.org/downloads/)
- [Git](https://git-scm.com/)

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Vishalsingh002/cse-resource-hub.git
   cd cse-resource-hub
   ```

2. **Create and activate a virtual environment**
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .venv\Scripts\Activate.ps1
   # macOS / Linux:
   source .venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables (optional for local SQLite)**
   - Create a local `.env` file (already gitignored — never commit secrets) if you want to connect Turso, Cloudinary, or Firebase Auth.

5. **Start the application**
   ```bash
   python app.py
   ```

6. **Open in your browser**
   ```text
   http://127.0.0.1:5000
   ```

---

## Public API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/papers` | List verified academic resources (supports `branch`, `semester`, `type`, `q`) |
| `POST` | `/api/upload` | Submit a study resource for review |
| `GET` | `/api/contributors` | Fetch top student contributors for the Campus Hall of Fame (excludes admin uploads) |
| `GET` | `/api/download/<id>` | Download a verified resource |
| `POST` | `/api/feedback` | Submit a missing paper request, issue report, or fair-use notice |
| `POST` | `/api/visit` | Privacy-friendly anonymous visit beacon for aggregate daily analytics |

*(Protected admin console endpoints require an authenticated session and are used internally by `/admin`.)*

---

## Contributing

Contributions from students and developers are always welcome!

1. Fork the [repository](https://github.com/Vishalsingh002/cse-resource-hub)
2. Create your feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m "Add improvement"`)
4. Push to your branch (`git push origin feature/improvement`)
5. Open a [Pull Request](https://github.com/Vishalsingh002/cse-resource-hub/pulls)

---

## Maintainer

- **[Vishal Raj](https://github.com/Vishalsingh002)** — B.Tech CSE, Quantum University

---

## License

This project is open-source under the **MIT License** — see [`LICENSE`](LICENSE) for details.
