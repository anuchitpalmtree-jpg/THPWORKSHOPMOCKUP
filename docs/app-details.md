# App Details

## Demo Data

Starter records live in `src/data/demo-data.ts`. They are intentionally fictional and should stay realistic enough for a workshop story.

## Brand And Interface Notes

| Item | Current decision |
| --- | --- |
| Logo | Use `public/brand/postsible-together.png`, copied from the supplied `THPmockup.png` reference. |
| App name in header | Show `Merchant Growth` and `Workshop App` beside the logo. |
| Visual tone | Thailand Post red for primary actions, clean white/gray surfaces, large Thai text for non-technical merchants. |
| Navigation | Mobile-first bottom navigation with four workshop screens. |

## Record Definitions

| Record | Important fields | Notes |
| --- | --- | --- |
| Merchant snapshot | shop name, owner, channels, summary numbers | Main container for demo state |
| RFM segment | segment name, count, action | Used on RFM screen |
| Customer record | nickname, province, last order, frequency, total value, segment | Fictional examples only |
| Opportunity province | province, signal | Used for "พื้นที่บอด" |
| Subscription member | customer/package name, product, frequency, next shipment, status, monthly price | New demo plans are prepended to this list |

## Status Values

| Area | Status | Meaning |
| --- | --- | --- |
| Subscription | พร้อมส่ง | Normal upcoming shipment |
| Subscription | ใกล้ถึงรอบ | Shipment is coming soon |
| RFM | ขาช้อป / ภักดี / เริ่มห่าง / ลูกค้าใหม่ / ลูกค้าหลับ | Customer action group |

## Calculations

- Dashboard member count starts at 58 and increases when demo plans are added.
- Monthly recurring revenue starts at ฿86,400 and increases by the price of newly added demo plans.
- Shipment bar heights are calculated from the highest month in the six-month sample.
- Forecast bars are fixed demo values for the workshop story.
- Captive value is a sample business storytelling number, not an accounting valuation.
- Stickiness score is a sample workshop indicator, not a production customer health model.

## Imports And Exports

No imports or exports are enabled in the current demo. If the app becomes a pilot, recommended next steps are merchant CSV import and a one-page workshop summary export.

## Ownership And Support

| Area | Owner before pilot |
| --- | --- |
| Business story and metrics | Thailand Post product/workshop owner |
| Demo data accuracy | Product owner and workshop facilitator |
| Code changes | Front-end owner or Codex-assisted maintainer |
| Go-live approval | Thailand Post business owner |

## Support Expectations

For workshop demos, verify the app on the presentation laptop before the session. For pilot use, add shared saving, sign-in or edit permission, backup expectations, and a clear support contact.

## Skill Compliance Notes

- Base UI is used for the create-plan dialog behavior.
- Shared saving is intentionally not enabled yet because the current requirement is a local workshop demo with dummy data.
- Database schema and migration folders are prepared for pilot expansion, but no migration is generated until a real shared database is approved.
