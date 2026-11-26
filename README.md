# ACE Field Basics

New-hire training app for ACE Fire LA: the parts, tools and trade words of fire protection testing, with pictures, flashcards, quizzes and a matching game, in English and Spanish.

Published with GitHub Pages at https://acefirela.github.io/field-basics/

- `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`: the app. These are generated.
- `source/`: what the app is built from. `cards.js` holds the topics and card text, `pics.js` the drawings, `index.src.html` the page. `python3 source/build.py web .` rebuilds the app into this folder.
- `photos/` (optional): real photos that replace drawings. Add the card id and file path to `PHOTOS` in `source/src/index.src.html`, then rebuild.

The content is a draft until the lead tester has reviewed it.
