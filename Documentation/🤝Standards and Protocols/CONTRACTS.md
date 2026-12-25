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
| `APKSoftapp.describe` | name `Barcode & QR Code Scanner`; controls for camera, photos, clear and export | `index.html:352` |
| Problem codes | `permission_denied`, `device_busy`, `device_unreachable`, `unsupported_browser`, `file_unreadable`, `bad_input` | `index.html:370-545` |

## Decoding
| Item | Value | Kept by |
|---|---|---|
| `NATIVE_FORMATS` | `qr_code`, `data_matrix`, `code_128` | `index.html:322` |
| `REPEAT_WINDOW_MS` | 2000 (one entry per code per window) | `index.html:325`, `:488` |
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

The file name is `scanned_symbols_<milliseconds>.json` (`index.html:531-545`). Misses are left out.

## Table
| Item | Value | Kept by |
|---|---|---|
| `APKTable` id | `scan-history`, columns `time`, `format`, `code`, `source` | `js/scan-table.js` |
| Cell content | Text or a built node, never markup | `js/scan-table.js` header |

## Model interchange
The page saves no building or system model. So it writes no `.ifc` twin (see Principles).

The page has no port and no MQTT topic.
