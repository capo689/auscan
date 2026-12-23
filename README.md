# AuScan · Terrain comparison

**Geospatial research prototype** · [Dashboard preview](https://adamcagle.com/project-previews/index.html?project=auscan) · [Technical whitepaper](docs/WHITEPAPER.md)

Can a reviewer tell a similar landform from a similar color? I built a React prototype to compare candidate terrain with reference locations and surface the features behind a proposed match.

## Inspect a comparison without an account

![A ridge and branching channels, a mirrored ridge, and a misleading grid of fields](review/terrain.svg)

These are original vector drawings made for this repository. B mirrors A. C uses the same palette for rectangular fields. No satellite pixels, precise coordinates or provider data appear in this exercise. The [example results](review/observations.json) are hand-authored and were never sent to a model.

| Panel | What a reviewer can see | What to do |
| --- | --- | --- |
| B | The rust-colored band and branching channels follow a similar pattern. | Compare independent mapping and ground observations before interpreting the feature. |
| C | The hue matches. The edges form a regular grid. | Reject a match based on color alone. |

A score ranks resemblance under a prompt. It cannot establish mineral presence, grade, rights, economic value or a probability of discovery. The historical example used a known location. It has no blinded holdout or measured error rate.

## What reaches the model

[AuScan.jsx](src/AuScan.jsx) prepares image URL blocks and text labels for a model request. A URL in the request does not prove the image loaded. The returned descriptions, matches and scores are model interpretations. A failed request or parse can fall back to a zero in the original UI. Treat those rows as missing data.

The [offline validator](review/validate.mjs) separates missing imagery and malformed output from a low score. Run the [fixture tests](review/fixture.test.mjs) with Node.js 24 from a clean checkout.

```sh
node --test review/fixture.test.mjs
```

These tests cover the fixture contract only. They do not exercise imagery providers or validate geological predictions.

## Optional development path

The original prototype targeted a Claude React artifact. In a compatible environment, open the [component](src/AuScan.jsx) as a React artifact and review its image sources and network requirements before running it. Provider access, permissions and costs vary. The offline comparison above needs no account.

The [whitepaper](docs/WHITEPAPER.md) records the design, fallbacks and limitations of the original experiment. Use this Markdown edition for current interpretation.

[Adam R. Cagle](https://adamcagle.com) · [License](LICENSE)
