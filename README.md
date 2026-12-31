# Scientific Computing with Python

## Problem
Show scientific calculations and simulations with local, keyboard-accessible
visualizations and no mutable CDN or remote CSV dependency.

## Technical decisions
- D3 7.9.0 is vendored locally; see `vendor/THIRD_PARTY_NOTICES.md`.
- Synthetic scientific data is loaded once and reused; see `DATA_SOURCES.md`.
- The free-fall and oscillator curves are labeled as simulations.
- D3 uses `.text()` and `.attr()` without `.html()` or `.style()`.
- HTML tables provide equivalent data for assistive and keyboard users.

## Limitations
- Iris is not bundled because a verified canonical license/source could not be
  confirmed in this session.
- Unit conversion and the simulations are educational demonstrations, not
  validated scientific computation software.

## Verification

```bash
python3 -m unittest discover -s tests -v
node --check scientific_visualizations.js
```

## License

MIT. See [LICENSE](LICENSE).
