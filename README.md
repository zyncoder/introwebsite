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

## Change the song on loop

Edit `content/song.ts`: the title, the artist and the id from the YouTube link. Put a square picture for the disc in `public/assets/song/`.

## Admin, and signing in

Everything private is under `/admin`, behind one login: a dashboard, The Mess and the 2027 goals bingo. To add a page, make a folder in `app/admin` whose page is a client component, and list it in `components/admin.tsx`. Anything written in that component can still be found in the site's public scripts, so private text belongs in Supabase.

`/admin/mess` holds the recipes. Its recipes and ticks are in the Supabase project called "personal", which serves every personal app. The rules are in `supabase/migrations`.

- **Who can open it:** signing in is not enough. The address has to be in `private.members` with the app `mess`. Add one with `insert into private.members values ('mess', 'someone@example.com')`.
- **Changing the recipes:** copy the `source` column of `mess_plan` to `content/mess.private.ts` (git ignores it), edit it, run `node scripts/mess.mjs content/mess.private.ts`, and save both the source and the result back to the row.
- **Making an account:** there is no sign-up page. Add the person in Supabase under Authentication, Users, with an email and password.

`/admin/bingo`, the 2027 goals bingo, uses the same login with the app name `bingo`. Each square is a row in `bingo_squares`, edited on the page. Its count is the sum of its dated entries in `bingo_log` (the old `count` and `done_on` columns are unused). Prizes are in `bingo_prizes`, changed in Supabase, and the Sunday draws are in `bingo_draws`. The goals are never written in this repo.

For another app, add its own tables and check `private.is_member('<app>')` in their rules.
