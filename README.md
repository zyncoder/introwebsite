# introwebsite

Rajeev Roy's site: Next.js, exported as static pages and served by Cloudflare Workers.

    npm install
    npm run dev       # http://localhost:3000
    npm run build     # static site in out/

## Add an essay

1. Put its pictures in `public/writing/<slug>/`.
2. Write it in `content/essays/<slug>.mdx`. `<Figure>` and `<Text>` are available without importing.
3. Add it to the list in `content/essays/index.ts`.

The page, the home page entry and the number in the title come from that list.

## Add a tool

Put a 1440 × 900 screenshot in `public/tools/` and add the tool to `content/tools.ts`.
