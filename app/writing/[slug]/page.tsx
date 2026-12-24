import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
    openGraph: {
      type: "article",
      siteName: "Rajeev Roy",
      title,
      description,
      url: `/writing/${slug}/`,
      images: [{ url: `/writing/${slug}/preview.jpg`, width: 1200, height: 630, alt: `Magazine cover: ${title}` }],
    },
  };
}

export default async function EssayPage({ params }: Props) {
  const { slug } = await params;
  const index = essays.findIndex((e) => e.slug === slug);
  if (index < 0) notFound();
  const { title, titleFont, Body } = essays[index];

  return (
    <div className="page-essay">
      <main className="container essay">
        <a className="essay-back" href="/#writing">Back to Marginalia</a>
        <article className="essay-body">
          <h1 className={`essay-title ${titleFont}`}>{`${index + 1}. ${title}`}</h1>
          <Body />
        </article>
      </main>
      <Footer />
    </div>
  );
}
