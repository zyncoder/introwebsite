import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cover } from "@/components/cover";
import { Footer } from "@/components/footer";
import { essays } from "@/content/essays";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return essays.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const essay = essays.find((e) => e.slug === slug);
  if (!essay) return {};
  const { title, description } = essay;
  return {
    title: `${title}, by Rajeev Roy`,
    description,
    openGraph: { type: "article", title, description },
  };
}

export default async function EssayPage({ params }: Props) {
  const { slug } = await params;
  const index = essays.findIndex((e) => e.slug === slug);
  if (index < 0) notFound();
  const { title, titleFont, stock, ink, Body } = essays[index];
  const next = (index + 1) % essays.length;

  return (
    <div className="page-essay">
      <main>
        <article>
          <header className="opener" style={{ backgroundColor: stock, color: ink }}>
            <div className="opener-inner">
              <a className="essay-back" href="/#writing">Back to Marginalia</a>
              <h1 className={`essay-title ${titleFont}`}>{`${index + 1}. ${title}`}</h1>
            </div>
          </header>
          <div className="container essay-body"><Body /></div>
        </article>
        {next !== index && (
          <nav className="next-shelf" aria-label="Next essay">
            <img className="next-cat" src="/assets/newsstand/cat.svg" width={330} height={300} alt="" loading="lazy" />
            <div className="shelved"><Cover essay={essays[next]} number={next + 1} level="h2" /></div>
          </nav>
        )}
      </main>
      <Footer />
    </div>
  );
}
