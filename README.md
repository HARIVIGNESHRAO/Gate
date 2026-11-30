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
3. Deploy. The site uses a static export with a Pages Function for PDF streaming. No environment variables are required.

The PDF reader streams the original GATE Overflow volumes and the UPSC Google Docs PDF export through a Pages Function. Use Git integration so Cloudflare picks up the root `functions/` directory. No PDF files are stored in the repository.

To preview the PDF reader locally, build the site and run `npx wrangler pages dev out` from the project root. The plain Next.js dev server previews the rest of the site.

See the [Cloudflare Pages static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).
