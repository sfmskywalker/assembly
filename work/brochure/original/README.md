# Partner brochure

The two standalone files in outputs are ready to open locally. The HTML has no runtime dependencies. The marina scenario is an illustrative new example.

To revise the copy or layout, edit index.template and run the following from the design workspace. The scripts use the local Playwright and Sharp installations.

- `python3 work/brochure/build.py` embeds the fonts, art, licenses and MP3 in the HTML.
- `node work/brochure/test.cjs` checks the preview, dialogs and network use on ten viewport sizes.
- `node work/brochure/export.cjs` renders the A4 version with the same print stylesheet and compressed artwork. Check the page count and visual rendering after any edits.

The generated illustrations, original sea recording and its matching continuation file are retained here. The embedded MP3 uses a gain adjustment of 11 dB, a 0.28-second fade-in and a 1.6-second fade-out. There is no music track.
