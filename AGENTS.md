# Codex Notes For Future Work

## App Purpose

This is a Thailand Post merchant growth mockup for workshop presentations. It demonstrates how an online seller can see customer insight, captive loyalty value, and subscription shipping revenue from Thailand Post services.

## Business Rules To Preserve

- The shop persona is "สวนป้าแดง", owned by "ป้าแดง".
- All numbers and records are dummy data for presentation only.
- The first screen must open directly into a usable dashboard, not a marketing page.
- The app must clearly connect screens to projects ⑤ Subscription, ⑥ RFM Insight, and ⑦ Captive / Loyalty.
- Do not add real customer data, secrets, or production claims unless the business owner approves them.
- Do not use localStorage or sessionStorage for the demo interaction; temporary state should remain in React state.

## Project Structure

- `src/app`: Next.js app entry points and API route handlers.
- `src/components/merchant-growth`: business-specific screens and workflow UI.
- `src/components/ui`: shared interface components if added later through shadcn CLI.
- `src/data`: starter/demo data.
- `src/types`: business record shapes.
- `src/lib`: calculations, formatting, permissions, and shared helpers.
- `src/db`: future database connection and schema notes.
- `docs`: business-facing specification, operating notes, launch notes, and change log.

## Verification

- Run `pnpm build` before calling changes ready.
- Run `pnpm dev -p 8080` for local review.
- Check the app at `http://localhost:8080/` or the port selected by the dev server.
- Verify bottom navigation, RFM view, Loyalty view, Subscription view, and the create-plan dialog.

## Deployment Assumptions

Current state is local demo only. Shared data, sign-in, database migrations, backups, monitoring, and hosting ownership must be confirmed before pilot or production use.

## Framework Notes

This app uses Next.js App Router, React, TypeScript, Tailwind CSS, Base UI, Drizzle, and Neon-ready database helpers. Confirm current framework docs before major routing, database, or deployment changes.

Official docs used for the current foundation:

- Next.js App Router layouts/pages and route handlers.
- Base UI Dialog.
- Drizzle and Neon Postgres setup/migrations.
