# RM InnovationX — Website starter

A responsive React + Vite website for RM InnovationX, designed for GitHub Pages.

## Included
- Cinematic animated intro with skip control
- Responsive multi-page website using hash-based routing (works with GitHub Pages)
- Three.js industrial hero scene
- GSAP scroll reveals
- Responsive desktop/mobile layouts
- Project portfolio with status labels and project detail pages
- Products marked Coming Soon
- Services, industries, innovation/R&D, careers and founder sections
- Contact form that prepares an email using the visitor's email application
- WhatsApp contact link
- Guided RM InnovationX website assistant
- Sound toggle and volume control for subtle interface tones
- Reduced-motion support, keyboard-friendly controls and semantic page structure
- Privacy, terms, disclaimer and enquiry-terms starter drafts

## Important content checks before publishing
1. Confirm that `contact.rminnovationx@gmail.com` has been created and is accessible.
2. Confirm that the WhatsApp number is intended for public business contact.
3. Replace social profile placeholders in `src/App.jsx` with real official URLs.
4. Add the approved company logo and founder photograph when ready.
5. Review all project statuses. The current project descriptions are concepts or in development, not completed installations.
6. Review legal drafts for the actual business and data practices before publishing.
7. The enquiry form opens the visitor's email application. It does not upload files or store submissions. The visitor must attach a selected file manually. For a hosted form with file uploads, connect a form backend/service later.
8. The website assistant is a guided FAQ, not a live generative AI service.

## Run locally
Install Node.js, then:

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

The production website is generated in `dist/`.

## Publish on GitHub Pages
1. Create a new public repository, suggested name: `rminnovationx`.
2. Upload the contents of this project folder to the repository root (not the ZIP file itself).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Add the workflow below as `.github/workflows/deploy.yml`.
6. Push the files to the `main` branch. GitHub Actions will build and publish the site.

### GitHub Actions workflow

```yaml
name: Deploy RM InnovationX
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Suggested repository
GitHub username remembered from prior work: `ravirajmahajan23-maker`  
Suggested repository name: `rminnovationx`

The expected Pages URL will be:

`https://ravirajmahajan23-maker.github.io/rminnovationx/`

This URL becomes valid only after the repository is created and the workflow succeeds.

## Custom domain later
When `rminnovationx.com` is purchased, configure it in **Settings → Pages → Custom domain** and add the DNS records GitHub provides. Do not add the custom domain until it is owned and DNS is configured.
