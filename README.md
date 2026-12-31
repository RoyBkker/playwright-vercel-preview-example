# Playwright on Vercel previews

A small Next.js app with a Playwright test that runs against the Vercel preview of the exact commit in a pull request. To use it in your own project, copy `.github/workflows/e2e.yml` and `playwright.config.js`.

[Pull request 1](https://github.com/RoyBkker/playwright-vercel-preview-example/pull/1) shows a run.

## How it works

1. You push to a pull request. Vercel builds a preview, and GitHub starts the workflow at the same time.
2. [Wait for Vercel Preview Deployment](https://github.com/marketplace/actions/wait-for-vercel-preview-deployment) waits until Vercel has deployed that commit and returns the URL. It needs no Vercel token here.
3. Playwright opens that URL.

The page shows the commit it was built from, and the test compares it with the head commit of the pull request. If the test ever opened an older preview, it would fail. Your own tests don't need this, so you can leave out `COMMIT_SHA`.

## Set it up

1. Import your repository in Vercel, so that Vercel builds every pull request.
2. In the Vercel project settings, open Git and turn on `deployment_status` Events. New projects have this off, and then Vercel doesn't tell GitHub the preview URL.
3. New projects also put previews behind a login. Under Deployment Protection, create a secret for Protection Bypass for Automation.
4. In GitHub, save it as a repository secret named `VERCEL_AUTOMATION_BYPASS_SECRET`.
5. Open a pull request.

Playwright sends the secret as a header with every request the page makes, including requests to other domains. Vercel's docs cover [other ways to pass it](https://vercel.com/docs/deployment-protection/automated-agent-access).

## Run it locally

```bash
npm ci
npx playwright install chromium
npm run dev
```

Then run `npm test` in a second terminal.

## Pull requests from forks

Vercel doesn't build these until someone on your team authorizes it. GitHub also keeps your secrets from them, so on a protected project the test sees the login page and fails.

## License

MIT
