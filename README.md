# Assembly

Assembly is a design for running organizations with people and AI agents. A founder can delegate an outcome, see who owns the work and step in for decisions reserved to them. The design covers multiple projects and teams, independent handoffs, pooled funding and decisions about when shared infrastructure could help.

## Start here

[Open the live Assembly preview](https://sfmskywalker.github.io/assembly/).

| Explore | What you’ll find |
|---|---|
| [Platform walkthrough](https://sfmskywalker.github.io/assembly/outputs/platform-walkthrough.html) | The interactive founder, sponsor and administrator mockups. |
| [Talk to Iris](https://sfmskywalker.github.io/assembly/outputs/platform-walkthrough.html#iris) | Turn a creative idea into a staffed studio project and return for the first study. |
| [Interactive brochure](https://sfmskywalker.github.io/assembly/outputs/autonomous-organizations.html) | The platform, example organizations and the proposed shared economy. |
| [Functional design](outputs/functional-design.md) | The product model, rules and decision record. |
| [Screen guide](outputs/platform-screens.md) | Prototype journeys, interactions and validation findings. |
| [Fund an Elsa Feature](outputs/fund-an-elsa-feature.html) | A research-backed example of an organization exploring pooled funding. |
| [Platform brochure PDF](outputs/inside-the-platform.pdf) | The architecture and capabilities at a glance. |

The examples are simulations. The interactive walkthroughs run in a browser and keep example state locally. The Elsa research points to public GitHub evidence.

## Files and sources

- [outputs](outputs) contains the design notes, shareable HTML, PDFs and architecture artwork.
- [work/product](work/product) contains the platform walkthrough source, including the Iris conversation and the original *Paper skies* artwork.
- [work/brochure](work/brochure), [work/platform](work/platform) and [work/combined](work/combined) contain the brochure templates, illustrations, typography, audio and build scripts.
- [work/validation](work/validation) and [work/funding-scan](work/funding-scan) contain design checks and the public evidence used in the prototype.
- [exhibits](exhibits) contains the four interactive exhibits originally used in the design conversation.

Run `python3 work/product/build.py` from the repository root to rebuild the offline platform walkthrough. See the [walkthrough source notes](work/product/README.md) for the browser checks. The original source interview is kept in its own workspace.

GitHub Pages publishes the preview from `main` through [the Pages workflow](.github/workflows/pages.yml). [The packaging script](pages/package.sh) copies the landing page, both HTML previews and their assets. For a local preview, run `sh pages/package.sh /tmp/assembly-site` and open the resulting `index.html`.
