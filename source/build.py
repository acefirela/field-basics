"""Build ACE Field Basics.

  python3 build.py            -> dist/index.html  (one self-contained page, for the Claude page)
  python3 build.py web OUTDIR -> OUTDIR/          (installable GitHub Pages app: page, manifest,
                                                   service worker; icons are copied from icons/)
"""
import hashlib
import os
import json
import pathlib
import shutil
import sys

root = pathlib.Path(__file__).resolve().parent

# The Google Apps Script web app that writes each finished final test into the results Sheet.
# Only the installable build sends results; the Claude page cannot reach other sites.
# It lives in the "ACE Field Basics - Test Results" Sheet owned by support@acefirela.com
# (Extensions > Apps Script); its code is kept in apps-script/Code.gs.
RESULTS_URL = os.environ.get(
    "RESULTS_URL",
    "https://script.google.com/macros/s/AKfycbyBOoi3uijA9_JGFVaI7M2GH4a-yMxyqc7eHJ6wLEmsukivZgLv2DhoLZLhQnMAGbvf/exec",
)
src = root / "src"

WEBHEAD = """<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#191E21" media="(prefers-color-scheme: dark)">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="ACE Basics">
<meta name="apple-mobile-web-app-status-bar-style" content="default">"""

MANIFEST = {
    "name": "ACE Field Basics",
    "short_name": "ACE Basics",
    "description": "ACE Fire LA new-hire training: parts, tools and trade words with pictures, flashcards and quizzes, in English and Spanish.",
    "start_url": "./",
    "scope": "./",
    "display": "standalone",
    "orientation": "portrait",
    "background_color": "#ECEFF1",
    "theme_color": "#1B2226",
    "lang": "en",
    "icons": [
        {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
        {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
        {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
    ],
}

# This app shares its web address (acefirela.github.io) with ACE Field SOPs, so the two apps see
# each other's saved files. This worker only ever deletes caches whose name starts "ace-basics-".
SW = """// ACE Field Basics service worker. Built __HASH__.
const SHELL = "ace-basics-__HASH__";
const FONTS = "ace-fonts";
const CORE = __CORE__;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.indexOf("ace-basics-") === 0 && k !== SHELL).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) e.respondWith(networkFirst(req));
  else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") e.respondWith(cacheFirst(req));
});

// Newest copy when there is signal, saved copy when there is none
// (or when the network takes longer than 4 seconds).
async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  let saved = await cache.match(req, { ignoreSearch: true });
  if (!saved && req.mode === "navigate") saved = await cache.match("index.html");
  const net = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; });
  if (!saved) return net;
  net.catch(() => {});
  const slow = new Promise((r) => setTimeout(() => r(saved), 4000));
  return Promise.race([net.catch(() => saved), slow]);
}
async function cacheFirst(req) {
  const cache = await caches.open(FONTS);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") cache.put(req, res.clone());
  return res;
}
"""

README = """# ACE Field Basics

New-hire training app for ACE Fire LA: the parts, tools and trade words of fire protection testing, with pictures, flashcards, quizzes and a matching game, in English and Spanish.

Published with GitHub Pages at https://acefirela.github.io/field-basics/

- `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`: the app. These are generated.
- `source/`: what the app is built from. `cards.js` holds the topics and card text, `pics.js` the drawings, `index.src.html` the page. `python3 source/build.py web .` rebuilds the app into this folder.
- `source/apps-script/Code.gs`: the Google Apps Script behind the final test. It lives in the results Sheet (\"ACE Field Basics - Test Results\") and adds one row per finished test. The copy here is for reference; changing it means pasting it into the Sheet's script editor and deploying a new version.
- `photos/` (optional): real photos that replace drawings. Add the card id and file path to `PHOTOS` in `source/src/index.src.html`, then rebuild.

The content is a draft until the lead tester has reviewed it.
"""


def page(webapp: bool) -> str:
    html = (src / "index.src.html").read_text(encoding="utf-8")
    html = html.replace("/*PICS*/", (src / "pics.js").read_text(encoding="utf-8"))
    html = html.replace("/*CARDS*/", (src / "cards.js").read_text(encoding="utf-8"))
    html = html.replace("<!--WEBHEAD-->\n", WEBHEAD + "\n" if webapp else "")
    html = html.replace("/*WEBAPP*/false", "true" if webapp else "false")
    html = html.replace("/*RESULTS_URL*/", RESULTS_URL if webapp else "")
    assert "/*PICS*/" not in html and "<!--WEBHEAD-->" not in html and "/*RESULTS_URL*/" not in html
    return html


if len(sys.argv) >= 3 and sys.argv[1] == "web":
    out = pathlib.Path(sys.argv[2]).resolve()
    out.mkdir(parents=True, exist_ok=True)
    html = page(True)
    (out / "index.html").write_text(html, encoding="utf-8")
    (out / "manifest.webmanifest").write_text(json.dumps(MANIFEST, indent=2) + "\n", encoding="utf-8")
    (out / "icons").mkdir(exist_ok=True)
    for f in sorted((root / "icons").glob("*.png")):
        shutil.copy(f, out / "icons" / f.name)
    core = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png",
            "icons/apple-touch-icon.png", "icons/favicon-32.png"]
    core += sorted("photos/" + f.name for f in (out / "photos").glob("*") if f.is_file()) if (out / "photos").is_dir() else []
    h = hashlib.sha256(html.encode("utf-8"))
    for name in core[2:]:
        h.update((out / name).read_bytes())
    sw = SW.replace("__HASH__", h.hexdigest()[:12]).replace("__CORE__", json.dumps(core))
    (out / "sw.js").write_text(sw, encoding="utf-8")
    (out / ".nojekyll").write_text("", encoding="utf-8")
    (out / "README.md").write_text(README, encoding="utf-8")
    print("wrote web app to", out, "build", h.hexdigest()[:12])
else:
    out = root / "dist"
    out.mkdir(exist_ok=True)
    html = page(False)
    (out / "index.html").write_text(html, encoding="utf-8")
    print("wrote", out / "index.html", len(html), "bytes")
