# Smoke test — CAPTURE.Scan

Is `CAPTURE.Scan` deployed? Written by `.apk.scripts/smoke.py` from the module's own shape; what each check means is in that script's header.

← [Wiki home](../README.md)

**❌ FAIL** — 2/3 checks, since 2026-11-01 09:22 EST

| Check | Target | Result | Detail |
|---|---|---|---|
| pushed | [APK.softapp.CAPTURE.Scan](https://github.com/LikeDotAudio/APK.softapp.CAPTURE.Scan.git) | ❌ | 1 commit(s) not pushed |
| web | [index.html](https://apk.audio/APK%3ASoftapps/CAPTURE/CAPTURE.Scan/index.html) | ✅ | HTTP 200 |
| app | `OS/Barcode & QR Scanner` → `PODS/POD.THIN/Softapps/CAPTURE/CAPTURE.Scan/index.html` | ✅ | present |

Re-run: `python3 .apk.scripts/smoke.py PODS/POD.THIN/Softapps/CAPTURE/CAPTURE.Scan`

<!-- smoke:sig e39f7ea2d2d2 since 2026-11-01 09:22 EST -->
