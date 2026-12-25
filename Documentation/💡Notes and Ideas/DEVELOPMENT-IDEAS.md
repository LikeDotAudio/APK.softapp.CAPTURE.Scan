# Development ideas — CAPTURE.Scan

← [Wiki home](../README.md)

These are directions that the code shows, with their reasons. Roadmap items live only in the APK.audio root `roadmap.htm`.

## Scan here, act in SPOG
This page only decodes and logs. The SPOG SCAN panel has the equipment list and the edit path (ROAD-3476). A second copy of that logic would drift.

## Same engine as SPOG
The choice of native detector or zxing-wasm matches `src/platform/scan/scan-decode.ts` in SPOG. One rule gives one behaviour on both screens.

## A record, not a model
The export is a capture log. The things that the labels name get their models in the BIM library.
