# Pixel Fold Lab

![Original instrument and indexed-color sample illustration](site/fold.svg)

**An eight-by-eight lossless compression bench.** Paint one of four indexed colors, compare fixed-width two-bit encoding against a small run-length byte representation, and inspect a decoded tile that must exactly match the input.

This is an independently authored, finite teaching exercise. It is not a real image file codec, encryption system, compression benchmark entry, professional optimizer or network transmission tool.

## Run locally

The browser runtime needs no packages, accounts or external services. Node 20+ runs the independent checks. Serve the local site directory using HTTP.

```sh
npm test
python3 -m http.server 8080 --directory site
```

Visit http://localhost:8080/. Direct file opening is unsupported because the local fixture JSON is loaded over HTTP. An approved existing Chromium executable and a test-only Playwright module are needed for the focused browser test harness; see [testing](docs/TESTING.md).

## Try a tile

1. Choose Signal bars, Cross-check, Frame specimen or Blank ivory. Each is an original invented pattern containing exactly 64 palette indexes.
2. Select a paint color, then activate a cell. Use Tab to access the roving tile focus, arrow keys to navigate, and Enter or Space to paint. The current position and color are labeled. Home and End move to the beginning or end of the current row.
3. Select Across rows or Down columns. The sequence used to encode the same tile changes; the image itself does not.
4. The fixed-width representation always contains 16 bytes. The run-length representation contains one byte per contiguous run in the selected sequence.
5. Inspect Run length or Fixed 2-bit. The visible hex receipt shows the actual encoded bytes. The decoded preview is computed from that byte array and the selected traversal, not copied from the input.
6. Filter the byte receipt for a palette index. This changes only the inspection view. Apply Undo pixel to restore the immediately previous changed tile, then Restore sample to return to the starting pattern.

### Observe compression and expansion

Signal bars has four horizontal bands. Across rows, each band forms a run of sixteen identical indexes: run bytes 3C 3D 3E 3F, four bytes total. Down columns, the same pattern contains 32 two-cell runs, so run-length encoding expands to 32 bytes. Cross-check has 57 runs because adjacent row boundaries sometimes meet with the same color: it expands to 57 bytes. A solid ivory tile produces one run of length 64, byte FC. The fixed-width payload remains sixteen bytes in every case.

All byte counts are for payloads only, given a fixed 8×8 dimension, palette, method and traversal already known by the decoder. A standalone format would need additional metadata. No cross-format ratio, real image compression claim or performance benchmark is offered.

## Architecture

```text
indexed tile (64 integers)
         |
 selected traversal (permutation)
         |
  +------+-------+
  |              |
fixed 2-bit    run-length
 bytes          bytes
  |              |
  +-- selected payload --+
                         |
                    exact decoder
                         |
                  compare all cells
```

The pure model includes traversal and inverse, pack/unpack, run extraction, bounded decoding and immutable paint state. [Model reference](docs/MODEL.md) covers exact arithmetic, malformed payload checks and independent oracle methodology.

The official [Global Data Compression Competition 2020 rules](https://www.globalcompetition.compression.ru/rules/) describe lossless restoration as a requirement for a software competition. The topic inspired this miniature independently written experiment; it was a coding competition, not a hackathon submission made by this project. No organizer datasets, entrant code, benchmark results, photographic assets or official format are used. See [provenance](docs/PROVENANCE.md).

## Documentation

- [Exact byte model](docs/MODEL.md)
- [Original patterns and sources](docs/PROVENANCE.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing and deployment](docs/TESTING.md)
- [Security and privacy](SECURITY.md)
- [Contributing](CONTRIBUTING.md)
- [Support](SUPPORT.md)
- [Rights notice](NOTICE.md)

Everything remains in browser memory; no file import, upload, account, analytics, external API or submission. Refresh clears the edit state. This source preview contains no active publication package or separate reuse license.

## Verified hosted source preview

[Open Pixel Fold Lab](https://brajesh31-dev.github.io/pixel-fold-lab/). On 2026-12-28, exact source commit `d7f9b19cf231258860b66526695f2a9c2f6db9ae` passed [Pages/browser verification](https://github.com/brajesh31-dev/pixel-fold-lab/actions/runs/52287826531) and [CodeQL](https://github.com/brajesh31-dev/pixel-fold-lab/actions/runs/52287826472). Ten expected public resources matched their source bytes; an unknown route returned the exact custom HTTP 404. In actual live browser interaction, Signal bars had a 16-byte fixed payload and a 4-byte row-traversal run-length payload, receipt 3C 3D 3E 3F. Switching to column traversal yielded 32 bytes (16-byte expansion), while decoded 64/64 cells stayed exact. The native Space key painted the first cell from ivory to cobalt; Undo restored ivory and the decoded tile remained exact at both steps. All four GitHub security alert lists showed zero open findings, main was the only branch, and no PRs or issues were open at this check. This is a point-in-time original educational source preview, not a standalone image codec benchmark, reuse licence or real file format.
