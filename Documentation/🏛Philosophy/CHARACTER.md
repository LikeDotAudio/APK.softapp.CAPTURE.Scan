# Character — CAPTURE.Scan

← [Wiki home](../README.md)

This scanner is strict about what it read.

## It never invents a read
> a photo with no symbol says so — no read is ever made up.
> — `index.html:319-320`

> `// an honest miss, shown — never replaced by a made-up code`
> — `index.html:499`

The footer says the same: "nothing is ever invented" (`index.html:311`).

## It probes, it does not guess the browser
The page tries to build a `BarcodeDetector` for the three formats. If it cannot, it uses the local WebAssembly reader (`index.html:332-347`). It does not read the browser name.

## It keeps everything local
The WebAssembly file is in the folder, never on a CDN (`index.html:314`). Photos stay in the browser.

## ScanGuard
> ScanGuard: a label held in view, or the same tag across a burst of photos, is one entry.
> — `index.html:488`

## A scar in the open
The log moved to the shared table component (ROAD-3494, commit `cfbc0e4`). The host element got the class `apk-table-host`. The shared style sheet hides that class (`vendor/apk-table/apk-table.css:62`). The tests use a stand-in for the table, so they do not see the screen.
