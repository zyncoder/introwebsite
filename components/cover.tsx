import type { Essay } from "@/content/essays";

/** An essay's magazine cover, which opens it. Leans on whatever shelf it is put on. */
export function Cover({ essay, number, level: Heading = "h3" }: { essay: Essay; number: number; level?: "h2" | "h3" }) {
  const { slug, title, titleFont, stock, ink } = essay;
  return (
    <article className="cover" style={{ backgroundColor: stock, color: ink }}>
      <img src={`/writing/${slug}/cover.webp`} width={1080} height={1440} alt="" loading="lazy" />
      {/* Plain link: next/link preloads files with "$" in their names, which Cloudflare redirects forever */}
      <Heading className={titleFont}><a href={`/writing/${slug}/`}>{`${number}. ${title}`}</a></Heading>
    </article>
  );
}
