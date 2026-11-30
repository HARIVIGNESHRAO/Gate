# GATE Workbench

A Next.js study hub for GATE Computer Science with textbook exercises, previous-year question PDFs, practice tests, and a subject revision checklist. The checklist stores progress in the current browser.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Deploy to Cloudflare Pages

1. Push this project to a Git repository and import it from the **Pages** tab in Cloudflare's **Workers & Pages** dashboard.
2. Select **Next.js (Static HTML Export)**. Set the build command to `npm run build` and the output directory to `out`.
3. Deploy. The site uses a static export and does not require environment variables or a server.

For a direct upload, run `npm ci` and `npm run build`, then upload the generated `out` directory to a Pages project. See the [Cloudflare Pages static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).
