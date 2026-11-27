# Birthday Surprise Website 🎂

A responsive birthday website made with **HTML, CSS and vanilla JavaScript**, using the five photos included in `assets/`.

## Run locally
1. Download and extract `birthday-surprise.zip`.
2. Open the extracted `birthday-surprise` folder.
3. Double-click `index.html` to open it in your browser.

No installation, build step, or server is required. You can also use the VS Code **Live Server** extension if you prefer.

## Personalize it
- Change `Sunshine!` and the birthday message in `index.html`.
- Replace the photos in `assets/` (keep the same filenames, or update the image paths in `index.html`).
- Change colors and fonts in `style.css`.

## Publish on GitHub Pages
1. Create a new **public** GitHub repository, for example `birthday-surprise`.
2. Extract this ZIP and upload the contents of the `birthday-surprise` folder to the repository root (so `index.html` is at the root).
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your website URL will appear in the Pages section.

## Project structure
```text
birthday-surprise/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── little-smile.jpg
    ├── pink-memories.jpg
    ├── turquoise-dress.jpg
    ├── little-princess.jpg
    └── blue-dress.jpg
```

The Google Fonts import is optional; the site falls back to system fonts if the browser is offline.
