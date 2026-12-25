# Architecture — CAPTURE.Scan

← [Wiki home](../README.md)

```
camera frames --+
flash photo ----+--> BarcodeDetector or zxing-wasm --> ScanGuard --> log --> count, table, JSON export
batch photos ---+
```

| File | What it is |
|---|---|
| `index.html` | Markup, style and script of the page. |
| `js/scan-table.js` | The log as an `APKTable`. |
| `vendor/zxing-wasm-3.1.5/` | Reader build of zxing-wasm (MIT). |
| `vendor/apk-table`, `apk-softapp`, `apk-contracts` | Shared components, copied. |
| `tests/table.test.mjs` | `node --test tests/*.test.mjs`, 2 tests, with `apk-table-shim.cjs`. |
| `display.json` | Launch Pad manifest. |

The camera loop decodes at most one frame each 150 ms and never starts a second decode before the first ends. A large frame is reduced to 1280 pixels before the WebAssembly read.

The page uses its own dark colours. It does not load the shared token style sheet.
