# OQOOL Knowledge Hub

This export contains the published visual edition, with 150 articles in 13 collections. The editable HTML, CSS, JavaScript, fonts and article illustrations are in `dist/`.

## Deploy from GitHub

1. Extract the ZIP and upload its contents to the root of your GitHub repository. The root should contain `vercel.json`, `README.md` and the `dist/` folder.
2. Import that repository as a new Vercel project. Keep the Root Directory at the repository root. The included configuration serves `dist/` as a static site.
3. Deploy, then open `/?page=7.1.2` on your deployment to check the article “Ask for help and find the reply”.

The website runs entirely in the browser. It requires no package installation, build step, or environment variables. Access controls on the original hosting service are separate from this source export. Configure the Vercel project's deployment protection if access should be restricted.

## Local preview

From the repository root, run `python3 -m http.server 8000 --directory dist` and open `http://localhost:8000/`.

## Editing

Edit article text and collection membership in `dist/articles.js`. Article visuals are in `dist/assets/articles/`. The layout and interactions use `dist/index.html`, `dist/app.js`, `dist/preferences.js`, and the two stylesheets in `dist/`.
