# CAPTURE.Scan — Barcode &amp; QR Code Scanner

> 📷 **Symbol Decoder &amp; Ingest Tool** — a client-side barcode, QR code, and DataMatrix scanner for APK.audio. Supports live video decode, dark-rack photo decode, and three operational modes: **Locate**, **Fill**, and **Verify**.

📚 **Wiki:** [Documentation/README.md](Documentation/README.md) — [principles](Documentation/%F0%9F%8F%9BPhilosophy/PRINCIPLES.md), [architecture](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/ARCHITECTURE.md), [delivery](Documentation/%F0%9F%8C%8DPublishing/DELIVERY.md).

---

## 🧩 Architectural Role
* **Family**: CAPTURE — `PODS/POD.THIN/Softapps/CAPTURE/`
* **Launch Pad**: group `Ingest and Capture`, sub-group `Symbol & Barcode`, stage `10` (`display.json`).
* **The Application**: `display.json` declares `"app": "APK:Softapps/CAPTURE/CAPTURE.Scan/index.html"`.
* **Processing**: Runs entirely in the client browser via native `BarcodeDetector` or WebAssembly decoder fallback. Never fetches from remote CDNs.

---

## 🚀 Modes &amp; Capabilities

1. **Locate Mode**:
   - Reads a barcode or QR code on a physical cable or patch point and navigates the SPOG canvas directly to that wire or device.
2. **Fill Mode**:
   - Reads equipment serial numbers or asset barcodes and directly populates `identity.serial` or `identity.asset_tag` properties on selected equipment cards.
3. **Verify Mode**:
   - Checks scanned barcodes against the open equipment netlist card, recording confirmed deployments or flagging discrepancies as field observations.
4. **Dark-Rack Photo Upload (`PhotoDecodeFallback`)**:
   - Supports uploading flash still photos taken in dark riser rooms or machine halls (`<input type="file" accept="image/*" capture="environment">`).
5. **ScanGuard**:
   - Throttles continuous camera reads on the same label to prevent burst duplicate recordings.

---

## 🏛 Philosophy
* **Capability over browser names**: Probes runtime capabilities (`BarcodeDetector` vs. canvas WebAssembly) rather than branching on user-agent strings.
* **Refusal over fabrication**: Only decoded labels are logged; ambiguous scans prompt for verification rather than guessing values.
* **Every import has its export**: Scanned symbol inventories can be exported as structured JSON or Markdown reports.

---

*© 2026 — Anthony P. Kuzub. MIT Licence.*
