# Smoke test — CAPTURE.Scan

Is `CAPTURE.Scan` deployed? Written by `.apk.scripts/smoke.py` from the module's own shape; what each check means is in that script's header.

← [Wiki home](../README.md)

**✅ PASS** — 3/3 checks, since 2026-11-01 09:23 EST

| Check | Target | Result | Detail |
|---|---|---|---|
| pushed | [APK.softapp.CAPTURE.Scan](https://github.com/LikeDotAudio/APK.softapp.CAPTURE.Scan.git) | ✅ | HEAD is on origin |
| web | [index.html](https://apk.audio/APK%3ASoftapps/CAPTURE/CAPTURE.Scan/index.html) | ✅ | HTTP 200 |
| app | `OS/Barcode & QR Scanner` → `PODS/POD.THIN/Softapps/CAPTURE/CAPTURE.Scan/index.html` | ✅ | present |

Re-run: `python3 .apk.scripts/smoke.py PODS/POD.THIN/Softapps/CAPTURE/CAPTURE.Scan`

<!-- smoke:sig d5114f1e2133 since 2026-11-01 09:23 EST -->
