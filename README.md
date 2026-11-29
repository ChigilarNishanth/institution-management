# Chigilar Educational Institutions

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Neon PostgreSQL](https://img.shields.io/badge/Database-Neon_PostgreSQL-00e599?logo=postgresql)](https://neon.tech/)
[![Deployment: Vercel](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)](https://vercel.com/)
![License: Not specified](https://img.shields.io/badge/License-not%20specified-lightgrey.svg)

**Institutional Governance & Multi-Portal Management System** for Chigilar Educational Institutions.

## Live Demo

**[Open the production application](https://institution-management-omega.vercel.app/)**

## Overview

A multi-campus institutional management application for trust and board oversight, admissions operations, staff workflows, and academic tracking. The Next.js App Router frontend presents a dark slate interface, while server routes connect portal operations to a PostgreSQL-compatible database and email OTP delivery.

The public landing page currently presents campuses in Chikmagalur, Shivamogga, and Bengaluru. Portal areas are organized around campus and institutional roles.

## Portals & Workspaces

| Portal | Responsibilities |
| --- | --- |
| **Chairman & Board** | Trust-wide governance, cross-campus facilities and budget oversight, and review of administrative activity. |
| **Admission Office** | Campus-scoped application processing, Transfer Certificate (TC) verification, and fee-ledger workflows. |
| **Trust Office** | Grant and scholarship administration, and authorization of campus facility budgets. |
| **Employees Workspace** | Role-oriented views for teaching staff, HODs (marks, attendance, and syllabus progress), principals, non-teaching/facilities staff, and system administrators. |
| **Student / Parent** | Read-oriented access to unit-test, mid-term, preparatory marks, and attendance information. |

These are the product's intended portal responsibilities; verify each workflow in the running application before relying on it operationally. See [Authentication and security status](#authentication-and-security-status) for current implementation limitations.

## Architecture

| Layer | Components | Notes |
| --- | --- | --- |
| Web application | Next.js 16 App Router, React 19, Tailwind CSS 4 | Pages and API routes live under `app/`; UI uses a dark slate theme. |
| Application services | Next.js route handlers, `middleware.js` | API endpoints cover authentication, marks, attendance, facilities, syllabus, users, and uploads. Middleware guards dashboard paths by checking the `user_role` cookie exists. |
| Database | Neon Serverless PostgreSQL; `@neondatabase/serverless` Pool | `lib/db.js` uses `DATABASE_URL` for PostgreSQL and includes a MySQL fallback when it is absent. `pg` and `mysql2` are also listed dependencies. |
| Authentication support | `lib/auth.js`, `lib/email.js` | JWT helpers, bcrypt password helpers, and Nodemailer Gmail SMTP OTP dispatch are present. See the security status below before production use. |
| Hosting | Vercel | The production URL is hosted on Vercel. Connect the repository to Vercel to configure deployment automation for pushes to `main`. |

```mermaid
flowchart LR
  Browser --> Next[Next.js App Router]
  Next --> Middleware[Dashboard middleware]
  Next --> Routes[API route handlers]
  Routes --> DB[Neon PostgreSQL]
  Routes --> Mail[Gmail SMTP via Nodemailer]
  Routes --> Audit[audit_logs table]
```

## Database Schema

The PostgreSQL schema is in [`lib/schema_pg.sql`](lib/schema_pg.sql). The repository also contains MySQL-oriented SQL files; use the PostgreSQL schema for Neon and treat MySQL scripts as the legacy/fallback schema unless you intentionally configure MySQL.

| Table | Purpose |
| --- | --- |
| `users` | User identities, password hashes, roles, campus, and department. |
| `otps` | Email verification codes, purpose, identifier, and expiry time. |
| `student_marks` | Student assessment marks, exam type, campus, and recording user. |
| `student_attendance` | Student attendance totals and campus attribution. |
| `syllabus_modules` | Department and campus syllabus modules, status, and completion tracking. |
| `campus_facilities` | Campus facility inventory, operational status, and management information. |
| `audit_logs` | Actor, role, campus, action, target, timestamp, and JSON details for audit events. |

The SQL files do not provide a complete production migration framework. Review the applicable schema and seed data before applying it to any database, and replace or remove demo data before deployment. Schema variants are not identical; in particular, `lib/schema_pg.sql` does not define `users.email`, although the OTP route queries that column. Add and populate the required email column as part of your reviewed database migration before using email OTP with this schema.

## Authentication and Security Status

The repository contains building blocks for email OTP authentication, but the current login flow is **not production-ready as an enforced 2-step verification system**:

1. The login screen/API accepts username, password, and a six-digit OTP field.
2. `POST /api/auth/send-otp` looks up the username, checks the submitted email against the account email when one is present, creates a six-digit code with a 10-minute expiry, stores it in `otps`, writes an OTP-request audit event, and calls `sendEmailOTP` in `lib/email.js`. The PostgreSQL schema must define `users.email` for this query to work.
3. `lib/email.js` sends mail through Gmail SMTP when `EMAIL_USER` and `EMAIL_PASS` are configured. Without them it logs the OTP to the server console in simulation mode; this mode is for local development only.
4. **Current gap:** `POST /api/auth/login` checks that the password and OTP fields are present and that the OTP has six characters, but does not verify the password or match the OTP to an unexpired database record. Do not treat successful responses from this endpoint as authenticated access until those checks are implemented and tested.
5. The login route sets `user_role`, `user_campus`, and `user_dept` cookies (plus `user_name`). The middleware currently redirects dashboard requests only when `user_role` is absent; it does not validate a signed session. Cookie options also do not currently enforce `HttpOnly`, `Secure`, or `SameSite`.

Before production use, implement and validate credential verification, one-time/expiry-bound OTP matching, signed server-verified sessions, secure cookie options, and authorization checks at protected API routes. Set a strong `JWT_SECRET`; `lib/auth.js` currently contains a fallback secret if the environment variable is missing.

## Audit & Compliance

`lib/auditLogger.js` provides `logAuditEvent` for writing actor, role, campus, action type, target, details, and timestamp data to `audit_logs`. Authentication routes also attempt to write OTP-request and login events. The logger catches database errors and reports them to the server log, so audit writes are not guaranteed, and the repository does not establish that every mark entry or administrative action is audited. Treat this as an audit facility to extend and operationally monitor—not as a complete compliance guarantee. Define retention, access, backup, and review policies appropriate to your institution and jurisdiction.

## Local Development

### Prerequisites

- Node.js 22 or newer
- npm
- A Neon PostgreSQL database for the primary configuration
- Gmail SMTP credentials (a Gmail App Password) to test real email delivery; otherwise OTP dispatch uses development simulation mode

### Configure environment variables

Create `.env.local` in the repository root:

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST/neondb?sslmode=require"
JWT_SECRET="replace-with-a-long-random-secret"
EMAIL_USER="your-smtp-account@gmail.com"
EMAIL_PASS="your-gmail-app-password"
```

Keep `.env.local` out of version control. Never commit database credentials, SMTP credentials, or production secrets. For the optional MySQL fallback, `lib/db.js` also reads `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` when `DATABASE_URL` is unset.

### Initialize the database

Review `lib/schema_pg.sql` and its seed statements first. Apply the PostgreSQL schema to the configured Neon database using your preferred SQL client, for example:

```bash
psql "$DATABASE_URL" -f lib/schema_pg.sql
```

Do not use demo seed accounts or sample credentials in production. Verify the schema matches the application features you intend to deploy; the repository contains multiple schema variants that are not identical.

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build and run the production server locally with:

```bash
npm run build
npm start
```

Lint the project with `npm run lint`.

## Deployment

The application is hosted at [institution-management-omega.vercel.app](https://institution-management-omega.vercel.app/). To configure deployment for your own environment, import `ChigilarNishanth/institution-management` into Vercel, add the required environment variables in the Vercel project settings, and deploy. Configure the Git integration to deploy changes from `main`; confirm the production environment points to the intended Neon database and SMTP account.

A successful deployment does not by itself establish that authentication, authorization, audit coverage, or compliance controls are production-ready; see the security notes above.

## Project Information

- **Repository:** [ChigilarNishanth/institution-management](https://github.com/ChigilarNishanth/institution-management)
- **Author:** Nishanth T Chigilar, PES University
- **License:** No `LICENSE` file is currently present. All rights are reserved unless a license is added to the repository.
