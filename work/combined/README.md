# Autonomous Organizations

The shareable file is `outputs/autonomous-organizations.html`. It includes the illustrated proposal, all six stories, the platform chapter, the decision preview, the handoff diagrams, audio, the interactive shared economy example and a four-sheet print layout. It uses Joey and Redmer as the recipients. External documentation opens only on request.

From the design workspace, run `python3 work/combined/build.py` to combine the two existing HTML exports. Each source stays intact. The build reuses one copy of the fonts and symbol definitions, scopes each chapter’s CSS, separates the two sets of controls, and adds navigation between stories and relevant platform features.

Run `node work/combined/check.cjs` to open a renamed copy in an otherwise empty directory with networking disabled. It checks the menu, links and return paths on desktop and mobile, verifies that images decode, and checks for unexpected requests and errors. Run `python3 work/combined/regression.py` to reapply both original interaction suites to the combined file.

Run `node work/combined/preview.cjs` to make screenshots and a temporary browser print proof. Review all four sheets after layout or copy changes.

The new chapter is in `economy.inc`, `economy.css`, `economy.js` and `economy-print.inc`. The two editions use the same local illustration from `scene.py`. The combined file links the venture studio to this chapter. The scenario runs in memory and has no external effects. Run `node work/combined/economy-check.cjs` to check the four steps, the two offers, recovery and wallet details, offline behavior and print dimensions.

The separate `outputs/market-assessment.md` is a working note for Sipke. It is not embedded in the partner file. The previous combined edition is in `work/combined/before-economy/`.
