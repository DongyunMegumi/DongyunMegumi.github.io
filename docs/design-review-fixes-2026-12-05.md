# Frontend Review Follow-Up

Date: 2026-12-05.
Original findings: [design-review-hydrogen-2026-12-05.md](design-review-hydrogen-2026-12-05.md).

## Implemented

- A shared `home/clipboard.js` returns the actual copy result. Clipboard rejection,
  unavailable APIs, and false/throwing legacy fallbacks cannot produce success
  feedback. The temporary fallback field is removed and focus is restored.
- Discord retains its original label across repeated clicks, suppresses concurrent
  copy requests, and reports feedback separately in the sidebar and contact section.
- Failed quote/email copies expose a labeled, read-only, selectable text field.
  Stale asynchronous requests cannot overwrite a newer result or language change.
- Desktop page titles use fixed role-based sizes (58px page/order, 64px collection).
  The old 68px order-title override at 1060px is removed. Existing mobile layouts
  were not redesigned or newly adapted.
- Hidden native radio inputs now display keyboard focus on their choice card.
  Selection and focus remain separate states. Commission motion honors reduced motion.
- Muted commission text is darker, language text is 12px, field labels are 13px.
  Calculated contrast exceeds 4.5:1 on the tested flat page, switch, summary and
  white backgrounds. This is not a pixel-based accessibility audit.
- The application page localizes its document title, natural-language placeholders,
  navigation/brand/language accessible names and expression-stepper names in zh/ja/en.
  Contract dialog labeling now references an existing element. Pricing and terms
  were not changed.
- The build and prototype server include the shared clipboard module. Syntax
  checks now include that module, the application script and the Akira viewer.

## Preserved / Pending

The featured pair, slanted browsing wall, hero overlay, dark ARCHIVE section,
customer model storage, and original character data remain intact.

Finding 5 (old plan cards pointing at changed character IDs) is NOT fixed.
An attempted change from detail-page links to reference-image entries was blocked
by automatic review because it changes the intended destination of preserved
material. No part of that link/collection patch was applied. User confirmation is
needed: restore independent old-character detail pages, or use reference-art dialogs.

## Verification

Run from `preview/portfolio-case`:

```powershell
npm run check
npm run test:feedback
```

The feedback suite executes the real scripts in JSDOM with browser services stubbed;
checks copy success/rejection/fallback/repetition/races, three-language attributes,
quote/contract/mail text, stylesheet declarations and flat-color contrast; then
checks the 12 built HTML pages for direct resource references and duplicate IDs,
source/output parity for changed assets, and preserved homepage structure.

Rebuilt with `node tools/build-portfolio.cjs`. Preview: http://127.0.0.1:4012/.
No commit, push or remote deployment was performed.

Modern Web Guidance's bundled accessibility/form guidance informed the status and
native-input handling. No new dependency was installed. Controlled task output,
logs and temporary data stay on E:.

No new real-browser screenshots, native clipboard/keyboard, WebGL interaction or
PDF-print verification was performed. The host browser's non-configurable C: data
location conflicts with the user's storage restriction; no alternate browser was
launched to bypass that restriction. DOM tests are not visual acceptance.
