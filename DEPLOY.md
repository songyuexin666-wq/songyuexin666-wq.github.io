# Deploy

This site is configured for GitHub Pages.

1. Create a public repository named `songyuexin666-wq.github.io` under the GitHub account `songyuexin666-wq`.
2. Push this project to the repository's `main` branch.
3. In the repository, open `Settings -> Pages` and set `Source` to `GitHub Actions`.
4. Wait for the `Deploy academic homepage` workflow to finish.

The public URL will be:

`https://songyuexin666-wq.github.io/`

The workflow runs `npm run check`, `npm run build`, and publishes the generated `dist` directory. Future pushes to `main` redeploy the site automatically.
