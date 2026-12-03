# RespiraVet

## Simple Folder Structure (No `assets` Subfolders)

```text
RespiraVet/
├── server.js
├── package.json
├── data/
│   └── organs.json
└── public/
    ├── introPage.html
    ├── index.html
    ├── organ.html
    ├── css/
    │   ├── reset.css
    │   ├── theme.css
    │   ├── animations.css
    │   ├── intro.css
    │   ├── orbit-ring.css
    │   └── organ-detail.css
    ├── js/
    │   ├── api-client.js
    │   ├── intro.js
    │   ├── orbit-ring.js
    │   └── organ-detail.js
    └── images/                  <-- Drop ALL your images right here!
        ├── main.png
        ├── main-logo.jpg
        ├── uni-logo.jpg
        ├── nostrils.jpg
        ├── nasal cavity.jpg
        ├── nasal septum.jpg
        ├── nasal turbinates.jpg
        ├── paranasal sinuses.jpg
        ├── pharynx.jpg
        ├── epiglottis.jpg
        ├── trachea.jpg
        ├── guttural-pouches.svg
        ├── soft-palate.svg
        └── larynx.svg
```

## How to run locally
1. Copy your image files directly into `RespiraVet/public/images/` (using your exact original filenames—spaces like `nasal cavity.jpg` work automatically!).
2. Open a terminal inside `RespiraVet`:
   ```bash
   npm install
   npm start
   ```
3. Visit `http://localhost:3000/` in your browser.
3.1 Or you can visit this website to see it `https://respira-vet.vercel.app` in your browser.
