import Link from "next/link";
import { Footer } from "@/components/footer";
import { essays } from "@/content/essays";

export default function Home() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">
                I <span className="cutout">build</span> <br />
                <img className="hero-photo" src="/assets/imgs/content-write/hero-sm-1.png" width={490} height={298} alt="Rajeev Roy" title="literally me" />{" "}
                for you <br /> as you{" "}
                <img className="hero-photo" src="/assets/imgs/content-write/giphy.gif" width={480} height={235} alt="" title="rickity rickity wrecked" /> <br />
                <img className="hero-arrow" src="/assets/imgs/content-write/hero-sm-3.png" alt="" />{" "}
                want
              </h1>
              <p className="hero-text">
                navigate the intricate realms of technology, <span>blending code craftsmanship</span> with a creative touch.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="tools">
          <div className="container section-inner">
            <h2 className="section-title">I <span className="cutout">built</span> these</h2>
            <p className="section-body">Tools, coming soon.</p>
          </div>
        </section>

        <section className="catalog" id="writing">
          <div className="container">
            <h2 className="catalog-title">I <span className="cutout">wrote</span> these</h2>
            <ol className="catalog-list">
              {essays.map(({ slug, title, titleFont, cover }, i) => (
                <li className="entry" key={slug}>
                  <img className={cover.plate ? "entry-plate" : undefined} src={cover.src} width={cover.width} height={cover.height} alt="" loading="lazy" />
                  <h3 className={titleFont}><Link href={`/writing/${slug}/`}>{`${i + 1}. ${title}`}</Link></h3>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
