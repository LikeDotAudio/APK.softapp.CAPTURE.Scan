# Manual — CAPTURE.Scan

← [Wiki home](../README.md)

## Purpose
The Barcode and QR Code Scanner reads QR, DataMatrix and Code 128 symbols. It reads from a live camera, from one flash photo or from many photos. It keeps a log and exports the log as a JSON file.

## Before you start
1. Open the page with `https://` or from `localhost`. A browser hides the camera on plain `http://`.
2. Allow the camera when the browser asks.

## Start
1. Open the Launch Pad.
2. Select **Barcode & QR Code Scanner**.

## Scan with the camera
1. Select **Open Camera**.
2. Hold the label in the frame.
3. Listen for the short tone.
4. Select **Stop Camera** when you finish.

## Scan a dark rack
1. Select **Dark-Rack Photo**.
2. Take a photo with flash.

## Scan many photos
1. Select **Import Photos (batch)**.
2. Choose all the label photos.

## Export the log
1. Select **Export Scans**.
2. Find the file `scanned_symbols_<number>.json` in your downloads.

## Clear the log
CAUTION: **Clear** removes all entries at once. Export first.

1. Select **Clear**.

## The screen
![Scanner after a batch of three label photos and one blank photo](../%F0%9F%93%B8Shots/scanapp.png)

*The result of an import of three generated Code 128 labels and one blank picture.*

WARNING: The table of decoded symbols does not show on the page at this time. Only the count shows. The page hides the table with the class `apk-table-host`. Use **Export Scans** to read the symbols.

| Item | Meaning |
|---|---|
| Decoder line | The decoding engine in use. |
| Count | The number of decoded symbols. Misses are not in the count. |
| Export Scans | Writes the decoded symbols. It does not write the misses. |

## Troubleshooting
| Problem | Cause | Action |
|---|---|---|
| A card says the camera is refused | The browser or the user blocked it. | Allow the camera for this site. |
| A card says the file is unreadable | The file is not a picture the browser can open, such as HEIC on a desktop. | Use JPEG or PNG. |
| The count does not increase for a label | The same code was seen less than 2 seconds ago. | Remove the label for 2 seconds. |
| A card says there is no decoder | The WebAssembly file did not load. | Reload the page without cache. |
| Export reports bad input | No symbol is in the log. | Decode a label first. |

## Limits
- The scanner reads three symbol types only.
- The log stays in memory. A page reload erases it.
- Locate, Fill and Verify against the equipment list are in the SCAN panel of the SPOG console, not here.
