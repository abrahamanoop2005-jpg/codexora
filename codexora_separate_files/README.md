# Codexora

A browser-based Python learning workspace with:
- Python execution powered by Pyodide
- Output and error display
- Basic rule-based debugging hints
- Responsive dark interface

## Run locally
Open `index.html` in a modern browser while connected to the internet. Pyodide is loaded from its CDN.

## Publish with GitHub Pages
1. Extract the project files.
2. Upload `index.html`, `styles.css`, `app.js`, and `codexora-icon.png` to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Wait for deployment and open the Pages URL.

## Important limitations
The debugger is a small rule-based hint checker, not an AI model. It will not automatically repair every bug. Pyodide runs standard Python in the browser; MicroPython hardware modules such as `machine`, GPIO, and sensor drivers are not emulated. Do not put passwords, API keys, or other secrets in browser-side code.
