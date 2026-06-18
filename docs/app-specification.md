# App Specification

## Purpose

Help Thailand Post present that merchants get more than delivery: they get customer insight, a stickier customer base, and monthly recurring revenue through scheduled shipping.

## Business-Friendly Plan

| Area | Plan |
| --- | --- |
| Business goal | Make online merchants quickly see that Thailand Post can help them sell more, retain customers, and create monthly recurring revenue, not only ship parcels. |
| People and permissions | Merchant owners and workshop teams can operate the demo. Leadership and observers can view the story. The current demo has one edit-capable action: creating a temporary subscription plan. |
| Main screens | Dashboard, RFM customer insight, captive loyalty, and subscription shipping. These are the four bottom-navigation screens used in the workshop. |
| Information tracked | Merchant profile, summary numbers, shipment trend, RFM groups, example customers, opportunity provinces, loyalty indicators, benefits, and subscription members. |
| Reporting | Summary cards, six-month shipment chart, RFM segment blocks, heatmap-style market view, loyalty gauge, churn warning, and recurring revenue forecast. |
| Launch and go-live | Current launch is a local workshop demo at `http://localhost:8080/`. Pilot and production require approved data, access decisions, shared saving, backups, and a named owner. |
| Project documentation | `AGENTS.md`, this specification, `docs/app-details.md`, `docs/deployment.md`, and `docs/change-log.md` are the source of truth for business behavior and handoff. |
| Maintenance approach | Business records live in `src/data` and `src/types`; calculations and permissions live in `src/lib`; screens live in `src/components/merchant-growth`; database setup lives in `src/db`. |
| Recommended foundation | Keep the current modern web app foundation because it opens directly into the working dashboard, supports reusable forms and reports, and can grow into shared database saving for pilot use. |
| Open questions | Pilot data source, edit permission owner, export needs, hosting owner, and privacy expectations for real customer data remain open before go-live. |

## People Using The App

| Person | What they need | Permission in this mockup |
| --- | --- | --- |
| ป้าแดง / merchant owner | Understand who to sell to, where to expand, and how recurring shipping helps revenue | View all demo screens and create demo subscription plans |
| Thailand Post workshop team | Present the three services in a simple story | View and operate the demo |
| Leadership / observers | See summary numbers and service potential | View only during presentation |

## Main Screens

| Screen | Purpose | Project link |
| --- | --- | --- |
| หน้าหลัก | Show shop health, key numbers, shipment trend, suggestions, and workshop readiness | Cross-service dashboard |
| ลูกค้าของฉัน | Group customers by RFM behavior and reveal opportunity provinces | RFM Insight ⑥ |
| ฐานลูกค้า | Show repeat purchase, captive customer value, churn warning, and value-based lock-in | Captive / Loyalty ⑦ |
| ส่งตามรอบ | Show subscription members, recurring revenue, forecast, and create-plan workflow | Subscription ⑤ |

## Information Tracked

- Merchant profile: shop name, owner name, sales channels.
- Customer groups: name, count, recommended action.
- Example customers: nickname, province, last order, frequency, total value, RFM label.
- Opportunity provinces: province and demand signal.
- Loyalty indicators: repeat rate, loyal customer base, captive value, churn risk, stickiness.
- Subscription members: customer/package name, product, frequency, next shipment, status, monthly price.

## Reports

- Four dashboard summary cards.
- Six-month parcel shipment chart.
- RFM segment blocks.
- Thailand heatmap-style market view.
- Captive loyalty score and trend.
- Monthly recurring revenue forecast.

## Workflow Rules

- All data is demo data.
- Creating a subscription plan adds it to the current browser session only.
- The demo does not use `localStorage` or `sessionStorage`; refreshes reset temporary additions.
- No real saving, sharing, or customer data import is enabled in the current demo.
- The app should use plain Thai language and large, readable controls for non-technical merchants.
- The top-left brand area uses the provided Postsible Together logo asset with the app name beside it.

## Open Decisions

- Whether the first pilot should keep demo-only data or connect to a shared merchant dataset.
- Who can edit subscription plans in a pilot.
- Whether reports need CSV/PDF export for workshop follow-up.
