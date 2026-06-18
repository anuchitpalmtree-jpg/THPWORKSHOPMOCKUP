# Deployment And Go-Live

## Current Launch Path

Local demo for workshop presentation.

- Run locally with `pnpm dev -p 8080`.
- Open `http://localhost:8080/` for the current local review.
- Current data is sample data only.
- No sign-in, shared database, production monitoring, or backups are active.
- Good for: visual walkthrough, service storytelling, workshop feedback.
- Not ready for: real merchant data, shared team edits, external customers, or production use.

## Internal Pilot Path

Before pilot:

- Confirm who can view and who can edit demo or pilot records.
- Replace fictional data with approved sample or anonymized merchant data.
- Connect shared saving through Postgres using `DATABASE_URL` or `POSTGRES_URL`.
- Run database migrations and test corrections to records.
- Decide where feedback will be collected after each workshop.
- Add exportable report if facilitators need to send a follow-up summary.

## Production Path

Before production:

- Confirm hosting owner, database owner, backup expectations, and support responsibility.
- Add sign-in and role-based permissions if real customer data is used.
- Add monitoring and usage tracking.
- Review privacy, consent, and data retention expectations.
- Test all workflows with real operational data.
- Prepare rollback or backup recovery plan.

## Environment Values

| Value | Needed for | Notes |
| --- | --- | --- |
| `DATABASE_URL` or `POSTGRES_URL` | Shared Postgres saving | Do not commit real values |

## Database Notes

The repository includes a starter Drizzle schema for snapshot-style saving in `src/db/schema.ts`. Migrations are not generated yet because the current app is demo-only.

Recommended pilot commands after database setup:

```bash
pnpm db:generate
pnpm db:migrate
```

These scripts should be added when shared saving is turned on.

Current package scripts already include `pnpm db:generate` and `pnpm db:migrate`; they should only be run after a real database URL is configured.

## Go-Live Checklist

- Business owner approves the story, numbers, and terminology.
- Data owner approves starter data or anonymized pilot data.
- Access owner confirms who can view and edit.
- Hosting and database accounts are available.
- Environment values are configured outside git.
- Build passes with `pnpm build`.
- Presentation laptop or hosted URL is tested before the workshop.
- Browser interaction is checked: bottom navigation, RFM view, Loyalty view, Subscription view, and create-plan dialog.
- Support owner is named for day-of-demo issues.

## Remaining Go-Live Risks

- Real customer data is not approved or connected.
- Edit permission owner is not confirmed for pilot use.
- Hosting account and custom domain are not selected.
- Database backup and support responsibilities are not assigned.
- Export, monitoring, and usage tracking are not implemented.
