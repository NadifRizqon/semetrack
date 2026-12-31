<div align="center">

# SemeTrack

**Full-stack academic schedule & unified attendance matrix tracker built for real-time semester monitoring.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_App-10B981?style=for-the-badge&logo=railway&logoColor=white)](https://semetrack-production.up.railway.app)
[![GitHub Repo](https://img.shields.io/badge/Source_Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/NadifRizqon/semetrack)

![Laravel 12](https://img.shields.io/badge/Laravel_12-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![Inertia.js](https://img.shields.io/badge/Inertia.js-9553E9?style=flat-square&logo=inertia&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

</div>

---

> [!TIP]
> ### Try the Live Demo
> **URL:** [https://semetrack-production.up.railway.app](https://semetrack-production.up.railway.app)
>
> | Access Option | Details |
> |---|---|
> | **One-Click Demo** | Click **"Isi akun demo"** on the login page, then click **Masuk** |
> | **Demo Email** | `demo@semetrack.test` *(password: password123)* |
> | **Create Your Own** | Register a fresh account to test isolated multi-user workspaces |
>
> *Note: Profile edits, password changes, and account deletion are locked on the demo account at the backend level to keep the sandbox clean for all visitors.*

## Preview

![SemeTrack Dashboard Preview](docs/Screenshot-dashboard.png)

## Why SemeTrack?

- **Unified Attendance Matrix:** Track every course session in a single interactive grid with instant **75% minimum attendance threshold** alerts.
- **Optimistic UI & Atomic Rollback:** Cell updates feel instantaneous on the frontend while safely rolling back per cell if a network or server request fails.
- **Isolated Multi-User Architecture:** Full session authentication, personal course CRUD, and server-side demo account protection.
- **Production-Ready Deployment:** Containerized with multi-stage Docker (Node 22 Vite build + PHP 8.3 Apache), automated idempotent seeding, and HTTPS proxy enforcement on Railway.