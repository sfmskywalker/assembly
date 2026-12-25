# What would you start?

The current HTML brochure and one-sheet A4 PDF are in outputs. The HTML embeds all media and fonts. The six organizations are illustrations of the proposal. The mobile app story lets readers switch the illustrated phone between a flower shop today and an earlier bakery. Its oral history is described in text. The 17-second studio preview has sea ambience and captions.

Edit index.template for screen and print copy. Print-only summaries use the onpaper class. The combined copy is authored for Joey and Ratner. The three-example edition and its earlier template are preserved under original.

From the design workspace, use the local Playwright and Sharp installations.

- When illustrations change, run `(cd work/brochure && node assets.cjs)` for the WebP assets. The source pair for the phone view is past.png and today.png.
- Run `python3 work/brochure/build.py` to embed the fonts, art, licenses and MP3 in the HTML.
- Run `node work/brochure/test.cjs` to check the six stories, photo switch, preview, navigation and network use on ten viewport sizes.
- Run `node work/brochure/export.cjs` to render the single A4 sheet with compact artwork. Check the page count, extracted copy and final rendering.

The generated illustrations, original sea recording and its matching continuation file are retained here. The embedded MP3 uses a gain adjustment of 11 dB, a 0.28-second fade-in and a 1.6-second fade-out. There is no music track.
