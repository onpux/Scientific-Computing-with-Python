# Security

The page uses a strict local-only CSP:
`default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self';
connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'`.

This blocks external scripts, inline styles/scripts and remote connections.
GitHub Pages cannot configure `frame-ancestors` or HSTS from repository files;
those require HTTP response headers from the hosting platform.
