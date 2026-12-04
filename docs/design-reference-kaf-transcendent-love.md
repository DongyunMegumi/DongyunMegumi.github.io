# Design Reference: KAF Transcendent Love

Studied: 2026-10-09. Scope: desktop only, for future portfolio sections.
Reference: [KAF official special site](https://kaf.kamitsubaki.jp/transcendent-love/).
This is a reference study, not authorization to redesign or deploy the current site.

## Visual Direction

The reference feels like a moving editorial poster, not a conventional card grid.
A full-bleed illustrated subject anchors the opening composition. A large central
wordmark, curved text bands and fragments sit at different depths around it.
Soft, continuously changing color fields contrast with sharp magenta typography.
The character remains the visual focus despite the dense surrounding graphics.

The recurring vocabulary is especially important: chapter numbers, vertical
English labels, serif Japanese text, thin orbital lines, crosses, barcode-like
strips, pixel mosaics, diagonal cuts and cropped character fragments. Repetition
makes differently arranged chapters feel part of one visual world.

These observations were checked in the rendered desktop page, not inferred
solely from asset names. [Visual source](https://kaf.kamitsubaki.jp/transcendent-love/).

## Layout And Reading Rhythm

- Fixed navigation is split around the centered wordmark. The wordmark becomes
  smaller below the opening scene while section links remain available.
- The opening and concept form a spatial sequence; the next chapters switch to
  readable, translucent surfaces with oversized vertical labels at the edge.
- Product information uses a large image with a smaller thumbnail column.
  Graphic material extends beyond the main reading surface instead of becoming
  another nested card.
- The track list is a full-width stack separated by thin lines. Hovering a row
  expands it into a much larger composition with vertical detail text.
- Dense poster-like sections alternate with open, readable sections. The
  whitespace and changes of scale matter as much as the decorative assets.

Observed sequence: opening, concept, artist/producer messages, contributor
messages, products, track list, outbound links, closing message and footer.
[Structure source](https://kaf.kamitsubaki.jp/transcendent-love/).

## Palette And Typography

Source values are reference tokens, not new portfolio defaults:

| Role | Reference value |
| --- | --- |
| Primary accent / text / rules | `#ff008b` |
| Opening / closing accent | `#ff0090` |
| Gradient pink | `#ffc4f8` |
| Gradient sky blue | `#6ec3f4` |
| Gradient pale violet | `#f1e9ff` |
| Gradient periwinkle | `#b9beff` |
| Secondary message accent | `#00a8ff` |
| Fallback background / text | `#efefef` / `#222222` |

The source uses translucent white reading surfaces, including `#fffc` and
`#ffffffe6`. The key relationship is a pale multicolor field with one strong
graphic accent, rather than equally saturated colors everywhere.

Typography: Shippori Mincho for the default/Japanese message face; Poppins for
English labels; Noto Sans JP for track titles and credits. Prominent graphic
titles also use image assets, including SVG, so a font choice alone cannot
reproduce their custom lettering.
[Style source](https://kaf.kamitsubaki.jp/transcendent-love/_astro/index.Bd8PnA70.css),
[font declarations](https://kaf.kamitsubaki.jp/transcendent-love/).

## Motion And Interaction

| Effect | Evidence and implementation direction |
| --- | --- |
| Opening text | Character scramble followed by color/scale changes and blur/fade; the source uses a 1.5-second scramble and session-based repeat control. Opening scramble was also captured in the browser. |
| Spatial hero | Three.js image/text scenes with curved text geometry. ScrollTrigger links camera, opacity and title scale to scroll position. The curved scene and smaller header title were visually checked. |
| Character transition | Source samples an image into particles, with separate dissolve/reconstruction thresholds. Mechanism verified in source; not independently measured frame by frame in this study. |
| Moving color field | Custom WebGL noise deforms/blends color layers. The changing field was observed at rest, including behind the track list. |
| Heading text | Source types headings at 100 ms per character after a delay, with a blinking underscore. |
| Product images | Source provides thumbnail switching with a 0.3-second opacity transition. The large-image/small-thumbnail arrangement was visually checked. |
| Detail rows | Desktop hover expands a track row; browser before/after screenshots confirmed it. Source uses a 0.5-second height transition with delayed detail opacity. |

Implementation sources:
[scene / splash / scrolling](https://kaf.kamitsubaki.jp/transcendent-love/_astro/Layout.astro_astro_type_script_index_0_lang.TWzq0DyV.js),
[gradient renderer](https://kaf.kamitsubaki.jp/transcendent-love/_astro/Gradient.ChZpFw6c.js),
[heading typing](https://kaf.kamitsubaki.jp/transcendent-love/_astro/TextType.C7sQpVeH.js),
[row / image transitions](https://kaf.kamitsubaki.jp/transcendent-love/_astro/index.Bd8PnA70.css).

The official bundles contain GSAP/ScrollTrigger and Three.js. This is not just
a static CSS gradient with generic fade-in animation. Library/version presence
is source evidence, not a requirement to copy the original implementation.

## Future Use In This Portfolio

These are design recommendations, not changes made during this study:

- Best fit: an individual character special page, a new project launch, or an
  editorial making-of chapter with artwork and a strong narrative sequence.
- Keep the existing site navigation and model-category structure intact. Give
  the new page its own visual world with a clear return to the portfolio.
- Use Megumi's logo and owned/authorized artwork. Derive the accent from the
  actual project image; the reference's magenta is not automatically mandatory.
- Start with one focal image, one large heading and a few depth layers. Add
  recurring SVG rules, labels and chapter markers before adding more effects.
- A making-of list could borrow the expanding-row idea for renders, wireframes
  and production notes. Retain click and keyboard access; hover is supplementary.
- Keep model inspection separate from the decorative scene. Do not obscure the
  viewer, alter model colors with global filters, or intercept orbit/zoom input.
- Do not run an expensive background renderer alongside the model renderer
  unnecessarily. Pause offscreen motion, provide a static fallback, and honor
  reduced-motion preferences when implementation is requested.
- Use HTML for functional text and controls; SVG is suitable for crisp graphic
  framing. Do not copy the reference's logos, artwork, music or prose.

## Study Boundaries

Inspected desktop opening, concept, message, product and track-list views;
used section navigation and verified one track-row hover expansion. Checked
official HTML/CSS/JS for fonts, colors and animation mechanisms. Screenshots
were temporary study captures, not assets added to the public site.

No mobile adaptation, application code changes, dependency installation,
customer-model upload, Git commit, push or deployment was performed.
Hashed source URLs may change; the official page is the stable reference entry.
