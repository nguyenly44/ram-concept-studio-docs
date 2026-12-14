# RAM Concept Hybrid Studio — User Guide (VitePress + GitHub Pages)

## Local Development

```powershell
npm.cmd install
npm.cmd run docs:dev
```

## Production Build

```powershell
npm.cmd run docs:build
```

## Deploy to a New GitHub Pages Repo

1. Create a new empty repository on GitHub (e.g. `ram-concept-studio-docs`).
2. Run inside `docs-site/`:

```powershell
git remote add origin https://github.com/<your-username>/ram-concept-studio-docs.git
git push -u origin main
```

3. On GitHub → **Settings → Pages → Source**, select **GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` builds and publishes automatically to `https://<your-username>.github.io/ram-concept-studio-docs/`.
