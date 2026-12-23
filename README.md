# introwebsite

Rajeev Roy's site: Next.js, exported as static pages and served by Cloudflare Workers.

    npm install
    npm run dev       # http://localhost:3000
    npm run build     # static site in out/

## Add an essay

1. Put its pictures in `public/writing/<slug>/`.
2. Write it in `content/essays/<slug>.mdx`. `<Figure>` and `<Text>` are available without importing.
3. Make its magazine cover: `python3 scripts/cover.py <picture> public/writing/<slug>/cover.webp`.
4. Add it to the list in `content/essays/index.ts`, with its paper and ink colours.

The page, the home page entry and the number in the title come from that list.

## Add a tool

1. Make its 1-bit picture from a screenshot: `python3 scripts/screen.py <screenshot> public/tools/<command>.png <box>`.
2. Add it to `content/tools.ts`. Visitors can then also open it by typing its command.
