# Security and privacy

Pixel Fold Lab is a static, finite educational exercise. It has no file importer, uploader, export, user-entered string input, accounts, identifiers, analytics, localStorage, credentials, backend, device access or external API. Palette and cell selections remain in browser memory. The sole dynamic data request reads the fixed local patterns.json. Source links require visitor activation. Hosting or browser infrastructure may retain ordinary request logs independently.

The codec validates 64 palette indexes, selected traversal and method, and bounded byte arrays. Run decoding refuses overflow, extra data and incomplete totals instead of allocating arbitrary output. UI data is rendered through created elements and textContent rather than unchecked HTML. A CSP restricts scripts, styles, images and connections to the same origin and denies objects, base changes and form submissions. These are limited defense-in-depth controls, not guarantees against browser or origin compromise.

Report security issues through a verified private interface when available, with affected path and safe synthetic reproduction only. Do not share private files, tokens, executable samples or actual sensitive data. No bounty or response interval is implied.
