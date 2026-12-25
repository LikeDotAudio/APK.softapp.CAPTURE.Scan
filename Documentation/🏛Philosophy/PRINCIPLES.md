# CAPTURE.Scan principles

## IFC and this app

IFC (ISO 16739-1:2024, IFC4X3_ADD2) is the model interchange of the site: every page that saves a **model** of a building or a system writes its native JSON and an `.ifc` twin through `APKSoftapp.saveModel`. CAPTURE.Scan saves no such model, so it has **no `.ifc` twin, by design**. Export Scans (`index.html`, `exportScansBtn`: `scanned_symbols_<time>.json`) writes the capture log: each barcode / QR symbol the camera or an imported label photo decoded, its text, format and time, misses left out. That is a record of what was read, not a model of the things the labels sit on; a device the labels identify gets its model (and its `.ifc`) in the BIM library and the editors that place it. The BIM repository's model-page census (`DATABASE.server.BIM SRC/tools/ifc/editors_census.py --pages`, `NATIVE_BY_DESIGN`) holds this app to that reason: if it ever saves a model (an inventory of placed devices), it must call `saveModel` and leave that list.

## Principles in the code
| Principle | Kept by |
|---|---|
| **Refuse rather than invent.** A blank photo is a miss. | `index.html:499` |
| **Capability over browser names.** | `index.html:332-347` |
| **No CDN.** The decoder ships in the folder. | `index.html:314`, `:324` |
| **One event per label.** | `index.html:488-496` |
| **A decoded string is data, never markup.** | `js/scan-table.js` header |
| **Every import has its export.** | `index.html:531` |

## Where it falls short
The decoded-symbol table is hidden on screen: `index.html:304` gives the host the class `apk-table-host`, and `vendor/apk-table/apk-table.css:62` sets that class to `display: none`.
