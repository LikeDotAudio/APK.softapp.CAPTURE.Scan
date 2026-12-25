# CAPTURE.Scan — Barcode &amp; QR Code Scanner

> 📷 **Symbol Decoder** — a client-side QR code, DataMatrix and Code 128 decoder for APK.audio: live camera, dark-rack flash photo, or a batch of label photos, logged and exportable as JSON.

📚 **Wiki:** [Documentation/README.md](Documentation/README.md)

📖 **Read more:** [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Development ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

---

## 🧩 Architectural Role
* **Family**: CAPTURE — `PODS/POD.THIN/Softapps/CAPTURE/`
* **Launch Pad**: group `Ingest & Capture` (`display.json`).
* **The Application**: `display.json` declares `"app": "APK:Softapps/CAPTURE/CAPTURE.Scan/index.html"`.
* **Decoding**: the platform `BarcodeDetector` when this browser builds one for the three formats; otherwise **zxing-wasm 3.1.5** (MIT, reader build), vendored in `vendor/zxing-wasm-3.1.5/` — the `.wasm` (966,895 B, sha256 `aecc1876…3931`) is served from this folder, never from a CDN. A photo the platform reads blank gets a second look from zxing. The same engine choice as WEB.SPOG `src/platform/scan/scan-decode.ts`.

---

## 🚀 Capabilities

1. **Live camera** — rear camera, decoded a few times a second.
2. **Dark-Rack Photo** — `<input type="file" accept="image/*" capture="environment">`: phones open the rear camera for a flash shot.
3. **Import Photos** — any number of label photos, decoded in turn. A photo with no symbol is logged as a miss.
4. **ScanGuard** — per code, from the last sighting: a label held in view, or the same tag across a burst of photos, is one entry.
5. **Export** — the decoded inventory as JSON.

**Locate / Fill / Verify** against the equipment netlist are not here: they live in SPOG's **▦ SCAN** panel (seat menu), which has the netlist and the draft/edit path (ROAD-3476). This page decodes and logs only.

---

## 🏛 Philosophy
* **Capability over browser names**: Probes runtime capabilities (`BarcodeDetector` vs. canvas WebAssembly) rather than branching on user-agent strings.
* **Refusal over fabrication**: only decoded labels are logged; a photo with no symbol is logged as a miss, never given an invented code.
* **Every import has its export**: the decoded inventory exports as JSON.

---

*© 2026 — Anthony P. Kuzub. MIT Licence.*

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 3/3 since 2026-11-01 09:23 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
