# Contracts — CAPTURE.Scan

← [Wiki home](../README.md)

## Manifest
| Key | Value | Kept by |
|---|---|---|
| `id` / `name` | `CAPTURE_Scan` / `Barcode & QR Code Scanner` | `display.json` |
| `group` / `subGroup` / `stage` | `Ingest & Capture` / `Capture Tools` / `10` | `display.json` |
| `kind` / `class` / `autostart` | `web` / `execution` / `false` | `display.json` |
| `app` | `APK:Softapps/CAPTURE/CAPTURE.Scan/index.html` | `display.json` |

## Application description and problems
| Item | Value | Kept by |
|---|---|---|
| `APKSoftapp.describe` | name `Barcode & QR Code Scanner`; controls for camera, photos, clear and export | `index.html:352-373` |
| Problem codes | `permission_denied`, `device_busy`, `device_unreachable`, `unsupported_browser`, `file_unreadable`, `bad_input` | `index.html:372`, `:374-390`, `:474`, `:535` |

## Decoding
| Item | Value | Kept by |
|---|---|---|
| `NATIVE_FORMATS` | `qr_code`, `data_matrix`, `code_128` | `index.html:322` |
| `REPEAT_WINDOW_MS` | 2000 (one entry per code per window) | `index.html:325`, `:490-495` |
| `FRAME_GAP_MS` | 150 | `index.html:326` |
| WASM file | `vendor/zxing-wasm-3.1.5/zxing_reader.wasm`, served from this folder | `index.html:324` |
| Fallback | zxing-wasm when there is no `BarcodeDetector`, or a still reads blank | `index.html:317-321` |

## Export file
| Field | Meaning |
|---|---|
| `time` | Local time of the read, as text. |
| `format` | Symbol format. |
| `code` | Decoded text. |
| `source` | `camera` or the photo file name. |

The file name is `scanned_symbols_<milliseconds>.json` (`index.html:531-544`). Misses are left out.

## Table
| Item | Value | Kept by |
|---|---|---|
| `APKTable` id | `scan-history`, columns `time`, `format`, `code`, `source` | `js/scan-table.js` |
| Cell content | Text or a built node, never markup | `js/scan-table.js` header |

## Model interchange
The page saves no building or system model. So it writes no `.ifc` twin (see Principles).

The page has no port and no MQTT topic.

## Camera and decoder settings

| Item | Value | Kept by |
|---|---|---|
| `ZXING_FORMATS` | the zxing names QR Code, DataMatrix, Code 128 | `index.html:323`, `:397-403` |
| zxing options | `tryHarder`, `tryRotate`, `tryInvert`; at most 8 symbols | `index.html:416` |
| Camera request | `facingMode` ideal `environment`, 1280 x 720 | `index.html:427-429` |
| Frame size | scaled to at most 1280 | `index.html:452` |
| Repeat memory | at most 256 codes | `index.html:493` |
| Beep | 1760 Hz | `index.html:510-521` |

## Table output

| Item | Value | Kept by |
|---|---|---|
| Copy and download | the table toolbar copies TSV and downloads `scan-history.csv`; both include the miss rows, the JSON export does not | `vendor/apk-table/apk-table.js` |
| CSV cells | written as decoded; a cell that starts with `=`, `+`, `-` or `@` is not neutralised | `vendor/apk-table/apk-table.js` |
| Events and lookup | `apk-table` `CustomEvent`; `APKTable.get(id)` | `vendor/apk-table/apk-table.js` |
| Test command | `npm test` = `node --test tests/*.test.mjs` | `package.json` |
| WASM SHA-256 | `aecc1876de036c62c8419f67a5e1a16b1698a325bcd190aa84810d516e263931` (matches the README) | `vendor/zxing-wasm-3.1.5/zxing_reader.wasm` |

## Audit coverage

Read in full: `README.md`, `display.json`, `package.json`, `index.html`, `js/scan-table.js`, both files in `tests/`, `vendor/apk-table/apk-table.js`, the zxing `LICENSE`. Not read: `zxing-reader.iife.js` (minified third-party code), the WASM binary (hash only), `apk-table.css`, `vendor/apk-contracts`. The tests were not run.
