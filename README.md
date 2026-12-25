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
5. Make the picture shown when its link is shared: `python3 scripts/preview.py`.

The page, the home page entry and the number in the title come from that list.

## Add a tool

Add it to `content/tools.ts` with a small ASCII preview. Visitors can click it or type its command.

## Add to The Wall

Put covers in `public/wall/<folder>/`, with small copies in `thumbs/`, and list them in `content/covers.ts`. Then add the collection to `content/wall.ts` and choose the few that go on the board. Opening one shows them all.

## Change the song on loop

Edit `content/song.ts`: the title, the artist and the id from the YouTube link. Put a square picture for the disc in `public/assets/song/`.
