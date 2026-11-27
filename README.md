# ACE Field Basics

New-hire training app for ACE Fire LA: the parts, tools and trade words of fire protection testing, with pictures, flashcards, quizzes and a matching game, in English and Spanish.

Published with GitHub Pages at https://acefirela.github.io/field-basics/

- `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`: the app. These are generated.
- `source/`: what the app is built from. `cards.js` holds the topics and card text, `pics.js` the drawings, `index.src.html` the page. `python3 source/build.py web .` rebuilds the app into this folder.
- `source/apps-script/Code.gs`: the Google Apps Script behind the final test. It lives in the results Sheet ("ACE Field Basics - Test Results") and adds one row per finished test. The copy here is for reference; changing it means pasting it into the Sheet's script editor and deploying a new version.
- `photos/` (optional): real photos that replace drawings. Add the card id and file path to `PHOTOS` in `source/src/index.src.html`, then rebuild.

The content is a draft until the lead tester has reviewed it.
