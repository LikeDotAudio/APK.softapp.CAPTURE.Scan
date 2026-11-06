# CAPTURE.Scan principles

## IFC and this app

IFC (ISO 16739-1:2024, IFC4X3_ADD2) is the model interchange of the site: every page that saves a **model** of a building or a system writes its native JSON and an `.ifc` twin through `APKSoftapp.saveModel`. CAPTURE.Scan saves no such model, so it has **no `.ifc` twin, by design**. Export Scans (`index.html`, `exportScansBtn`: `scanned_symbols_<time>.json`) writes the capture log: each barcode / QR symbol the camera or an imported label photo decoded, its text, format and time, misses left out. That is a record of what was read, not a model of the things the labels sit on; a device the labels identify gets its model (and its `.ifc`) in the BIM library and the editors that place it. The BIM repository's model-page census (`DATABASE.server.BIM SRC/tools/ifc/editors_census.py --pages`, `NATIVE_BY_DESIGN`) holds this app to that reason: if it ever saves a model (an inventory of placed devices), it must call `saveModel` and leave that list.
