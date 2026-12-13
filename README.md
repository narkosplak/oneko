# Oneko for Sunbird / Discord Phoenix (Windows x64)

A native Sunbird plugin that renders the classic **oneko** pixel cat chasing your mouse cursor over Discord Phoenix on Windows x64.

## Features
- Authentic 32×32 `oneko.gif` pixel art and full state machine (walking in 8 directions, alert, idle, scratching walls/self, tired, sleeping).
- True per-pixel alpha transparency, click-through (`WS_EX_TRANSPARENT`), never steals focus or appears in the taskbar.
- Configurable **speed**, **size** (`1x` / `2x` / `3x`), and **Only show over Discord** toggle in **Settings → Sunbird → oneko**.
- Clean unload when disabled or uninstalled.

## Hosting & Installation
1. Upload `oneko.js` and `oneko-windows-x86_64.dll` to a public GitHub repo (e.g. `https://github.com/narkosplak/oneko-sunbird`).
2. In Discord Phoenix, open **Settings → Sunbird → Install from URL** (or **Install from file**) and select `oneko.js`.
3. Enable `oneko` and accept Sunbird's native-plugin dialog.
4. *(If your repo URL differs from `narkosplak/oneko-sunbird`, update the **Native DLL URL** in the plugin's settings to point at your raw `oneko-windows-x86_64.dll` URL and toggle the plugin off/on.)*

## Building from source (Windows MSYS2 UCRT64)
```sh
gcc -O2 -shared -static -Wall -Wextra oneko.c -o oneko-windows-x86_64.dll -lgdi32 -luser32 -lm
```
