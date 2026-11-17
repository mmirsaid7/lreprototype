# Aurelia & Vance Private Estates — Implementation Kickstart

## Prototype scope
This project is a frontend-only visual prototype. Brokerage identity, agent details, listings, metrics, endorsements, press references, and contact details are illustrative placeholder content. The inquiry form simulates a submission in the browser only; it does not transmit, store, or retain visitor data.

## Experience architecture
- A single page with sections ordered: sticky navigation, editorial hero, portfolio, seller program, advisory tiers, social proof, agent authority, FAQ, private-client pre-footer, and footer.
- Every conversion CTA opens one shared inquiry Sheet. Trigger context determines the initial intent and subject; reopening resets prior entry. Visitors may edit both fields after the drawer opens.
- Standard section anchors and direct telephone/email links behave normally.
- Portfolio filters switch among all, active, and sold estates. Property cards are not clickable; only their dossier CTA opens the inquiry.

## Inquiry context mapping
- General consultation entry points: selling a property + Confidential Property Valuation.
- Mandate entry points: selling a property + exact mandate name.
- Active estate dossier: acquiring an estate + exact estate name.
- Sold estate dossier: selling a property + Similar Estate Valuation — [estate name].

## Implementation sequence
1. Establish this guide and `DESIGN_TOKENS.md`.
2. Configure app metadata, fonts, design tokens, smooth-scroll offsets, reduced-motion behavior, and image-host configuration.
3. Add typed estate content and shared inquiry context types.
4. Implement the accessible inquiry Sheet and shared page-level CTA state.
5. Build the modular page sections and responsive navigation/mobile CTA.
6. Run type/build checks, then verify desktop/mobile layout, anchor navigation, filters, drawer context, form validation, and confirmation/reset in the preview.

## Accessibility and responsive requirements
- Skip link, semantic landmarks/headings, visible keyboard focus, labelled inputs, accessible selected states, keyboard-operable filters and FAQ, and native Sheet focus/escape behavior.
- Respect `prefers-reduced-motion`; use motion only for restrained reveals and transitions.
- Desktop sticky navigation and FAQ layout must not obstruct content. On mobile the menu closes after anchor selection, and the fixed inquiry CTA hides while either the menu or Sheet is open.
- The drawer becomes full-width on small screens and allows its content to scroll independently.

## Asset policy
Use curated Unsplash architecture and editorial portrait assets with descriptive alt text, remote image configuration, and a styled fallback if loading fails. A stock portrait is illustrative and must not be represented as a verified likeness.

## Validation checklist
- `pnpm exec tsc --noEmit` and `pnpm run build`.
- Verify the preview renders at desktop and mobile viewports.
- Exercise all CTA mappings, portfolio filter states, mobile menu close behavior, drawer dismissal/reopen reset, intent/subject editing, required name/contact validation, simulated confirmation, and submit-another reset.
- Confirm no browser console or server compile errors.
