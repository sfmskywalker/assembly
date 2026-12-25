# Repeating the local design checks

Run from the design workspace. The browser scripts use the Playwright and Chromium paths available here. They drive fictional examples over local files in fresh profiles.

- Run `sh work/validation/run.sh` for the six decision models and presentation checks, direct links, stale tabs, the ten earlier cases and six continuity cases. The scripts save logs, screenshots and `results.json` in the working folders.
- Run `python3 work/validation/references.py` for local links, table shape, decision numbering and the four read-only source checksums.
- For a before and after comparison, run `node work/validation/probe.cjs` and `node work/validation/probe.cjs outputs/walkthrough.html`. The captured outputs are in `before.txt` and `after.txt`. The stale offer counterexample is in `challenge-before.txt`. Its current regression is part of `validate.cjs`.

The active sources for the walkthroughs are `work/walkthrough.html`, `work/validation/model.js` and `work/validation/case-ui.js`. After editing those sources, run `python3 work/assemble.py` and `python3 work/validation/deliver.py`. The Markdown files in outputs are authoritative. Other revision scripts and input snapshots in this directory preserve earlier stages of the design. Replaying them would overwrite later changes.
