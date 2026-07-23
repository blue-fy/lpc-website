# Local WordPress Dev Setup

## Purpose

Run the LPC mock site locally using the same application stack shape as production:

- Nginx
- WordPress on PHP-FPM
- MariaDB
- WP-CLI bootstrap and seeding

## Prerequisites

- Docker Desktop
- PowerShell
## First run

1. Copy `.env.example` to `.env` if it does not already exist.
2. Review the admin credentials in `.env`.
3. Run:

```powershell
PowerShell -ExecutionPolicy Bypass -File C:\Projects\LPC-Website\scripts\wp\dev-up.ps1
```

4. Open:

```text
http://localhost:8080
```

## What the bootstrap does

- starts Docker services
- installs WordPress if needed
- activates the `lpc-block-theme`
- applies permalink settings
- seeds pages, branch pages, and sample posts
- sets the front page and articles page

## Resetting the environment

If you want to rebuild from scratch:

```powershell
docker compose --env-file C:\Projects\LPC-Website\.env -f C:\Projects\LPC-Website\docker-compose.yml down -v
```

Then run the bootstrap command again.

## Notes

- ACF Pro is not bundled here; add it manually.
- The seed content is in `C:\Projects\LPC-Website\content\seed`.
- The theme package is in `C:\Projects\LPC-Website\theme\lpc-block-theme`.
