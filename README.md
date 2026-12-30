# Scientific Computing with Python

This project introduces the fundamentals of scientific computing using Python. It is designed for educational purposes, focusing on basic Python syntax, mathematical operations, and the creation of functions, classes, and scripts.

## Capabilities
- Basic Python syntax
- Mathematical operations and use of standard modules
- Creation of functions, classes, and scripts

## Suggested Projects
- **Scientific Unit Converter**: Convert between scientific units such as moles, Joules, Pascals, and more.
- **Basic Free Fall or Motion Simulator (MRU/MRUV)**: Simulate free fall or uniform/accelerated motion using Python scripts.
- **Console-Based Text Game**: Create a simple text-based game, such as riddles or maze navigation, playable in the console.

---

Perfect for learning, teaching, and demonstrating the basics of scientific computing with Python. You can adapt and expand these projects to fit your own learning goals and interests.

## Security and verification

D3 is loaded as version `7.9.0` with SRI. The meta CSP allows same-origin
scripts/styles, the pinned CDN, and the remote CSV host. No inline scripts are
used; `style-src-attr 'unsafe-inline'` is limited to D3-generated style
attributes used by the existing unit-converter controls. The page requests
`https://raw.githubusercontent.com/uiuc-cse/data-fa14/gh-pages/data/iris.csv`
(the `gh-pages` branch); the fetched data currently triggers a demo while the
visualized values are illustrative local data. The remote host can observe
visits; these are not validated scientific results.

Run the static HTML security checks with:

```bash
python -m unittest discover -s tests -v
```

These checks validate markup and CSP attributes; they do not exercise D3
rendering or browser-enforced policy behavior.
