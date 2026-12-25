# Inside the platform

A standalone, local companion to *What would you start?* for a partner conversation. The architecture is a proposal. All interactions explain design rules and use local state. No external actions, approvals, payments or integrations are performed. The links to technical documentation open only when selected.

The source of the decision rules is `outputs/autonomy.md`. The functional model and checks on promises come from `outputs/functional-design.md` and `outputs/external-trust.md`. The four-part map is a way of presenting those responsibilities. It leaves service boundaries, hosting and choice of technology open.

## Rebuild from the workspace root

1. Run `python3 work/platform/guide.py` to make the offline HTML. The generator embeds the hand-drawn vector diagram, the shared brochure mark, fonts, licenses, screen styles, dedicated print layout, and local interactions.
2. Run `node work/platform/check.cjs` to check all 120 combinations in the decision preview, the handoffs and comparison, the map and its keyboard behavior, internal links, overflow and network requests across 14 widths.
3. Run `node work/platform/map.cjs` to export the standalone system map from the same content as the HTML dialog.
4. Run `node work/platform/proof.cjs` to produce the two-page A4 PDF, collect print geometry and capture screen proofs. Run `pdftoppm -scale-to 1100 -png outputs/inside-the-platform.pdf work/platform/proof` to inspect both pages after changes.

The scripts use the existing workspace Playwright helper and local Sharp installation. The files in outputs have no runtime dependency on these tools. The PDF uses a condensed narrative that presents both exception paths and all three assurance options without requiring interaction.
