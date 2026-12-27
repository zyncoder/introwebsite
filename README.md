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

## Add a book to The Shelf

The books are in `content/shelf.ts`. Each needs a cover and a spine in `public/shelf/`. Draw the spine in `scripts/books.cjs`, save a picture of the cover next to it, and age both with `scripts/books.py`.

## Add a film to The Screening Room

Add it to `content/films.json`, with the ticket's colours, a title font like the poster's, and how much of each side of the poster to trim. Then run `python3 scripts/tickets.py <posters folder> <fonts folder>`. `size` is the size of the title on the back.

## Add to The Wall

The moodboard is in `content/board.ts`. Put a picture in `public/wall/board/` and give it a place for wide screens and one for phones. Mark it `cut` if its background is gone.

The archives below it are in `content/wall.ts`. Put covers in `public/wall/<folder>/`, with small copies in `thumbs/`, and list them in `content/covers.ts`. Then add the archive and choose the few that show on the page. Opening one shows them all.

## Change a recipe in The Mess

The week at `/mess/` is in `content/mess.ts`. Calories and protein are for one meal, half the pot. The shopping list adds itself up from the ingredients.

## Change the song on loop

Edit `content/song.ts`: the title, the artist and the id from the YouTube link. Put a square picture for the disc in `public/assets/song/`.
