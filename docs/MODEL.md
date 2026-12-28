# Exact bounded codec model

The source tile contains 64 integer palette indexes in the range 0 through 3, stored in row-major order. The four fixed colors are ivory, cobalt, coral and ink. The model validates shape and values before encoding. A tile is an abstract array, not an arbitrary image file, and the displayed original illustration is separate from the byte calculation.

## Traversal

Across rows enumerates indexes 0 through 63 directly. Down columns uses the permutation index(i) = 8 × (i mod 8) + floor(i/8), for i from 0 through 63. Both visit every coordinate exactly once. Encoding traverses the same tile through the selected permutation. Decoding reconstructs the linear sequence from bytes then applies the inverse mapping by writing each recovered value back to its original coordinate. The traversal is required input for decoding; it is not stored in either payload.

## Fixed-width packing

Each index fits in two bits because the palette contains exactly four values. Four consecutive indexes a,b,c,d form one byte using:

```text
byte = 64a + 16b + 4c + d
```

Equivalently the indexes occupy bit positions 7–6, 5–4, 3–2 and 1–0. Every 64-cell tile requires 16 bytes. For example, indexes [0,1,2,3] produce decimal 27, hexadecimal 1B. Decoding extracts each two-bit field by shifts and masks, recovering the exact four values in scan order. The decoder accepts exactly sixteen bytes. No padding or partial group is needed because the fixed cell count is divisible by four.

## Run length

Run-length encoding groups contiguous equal indexes in the scan, including adjacency across row or column boundaries. The largest possible run is 64, the smallest is 1. Its byte representation stores length minus one in the high six bits and color index in the low two bits:

```text
byte = 4 × (runLength - 1) + paletteIndex
length = floor(byte / 4) + 1
index = byte mod 4
```

A run of 16 ivory indexes produces decimal 60 (3C). A run of 64 ivory indexes produces decimal 252 (FC). An alternating sequence can have many length-one runs, so this representation is not guaranteed to be smaller than fixed packing. The payload contains exactly one byte per run. The decoder rejects zero-length byte arrays, more than 64 run bytes, any run that would exceed the fixed remaining cell count, and totals that fail to fill exactly 64 cells. A payload is an actual Uint8Array; generic arrays are not accepted as byte streams. The decoder checks the selected method and traversal. It does not implement standardized image formats or arbitrary file input.

## Compare accurately

The meter reports payload lengths only. The fixed dimensions, palette, codec selection and traversal must be supplied separately; they are not represented in these byte arrays. Headers, framing, metadata, implementation size, throughput and external application compatibility are not compared. Therefore the shown savings or expansion are meaningful only within this exact toy setting. No real-world compression ratio or standard format interoperability is asserted.

Signal bars across rows has four length-sixteen runs, so its payload is four bytes against the fixed sixteen. Down columns, it has eight columns each consisting of four runs of length two: 32 run bytes. Cross-check in either scan has 57 runs because seven neighboring boundary pairs have identical values. Solid ivory has one run. In all cases the model reconstructs the exact 64 original index values; the UI's decoded preview is created by decoding the actual selected byte array.

The byte receipt lists each byte's hex representation, start scan position and corresponding grid coordinate. A run row shows length and palette index; a fixed byte row displays all four indexes in it. Filtering for an index hides irrelevant receipt rows without changing the payload hex, decoded tile or counts.

## Edit state and verification

Paint checks a valid cell index and palette value and returns a new array; a no-op change preserves the previous undo checkpoint. Undo restores the immediately preceding changed tile and clears the checkpoint. Restore sample copies the original tile and clears history. Scanning and method selections do not mutate pixels. Selecting another original pattern creates a fresh editing session. No file or external data is processed.

The independent oracle uses ordinary arithmetic and a nested coordinate traversal rather than the production bitwise packer or run-building helper. It enumerates all 256 four-cell prefixes over the palette, placing them at the start of a fixed 64-cell tile, plus 128 deterministic 64-cell patterns from a fixed integer generator. With both scan directions it independently calculates the expected sequence, exact fixed payload bytes, exact run bytes and run count; both methods then decode and compare all 64 cells. This gives 1,536 exact round-trip assertions. Additional tests cover known byte strings, inverse permutation, invalid payloads, immutable edits, no-op undo and static privacy. This test set is synthetic and is not a compression performance benchmark.
