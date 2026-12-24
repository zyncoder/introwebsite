import { Footer } from "@/components/footer";
import { Prompt } from "@/components/prompt";
import { Rain } from "@/components/rain";
import { essays } from "@/content/essays";
import { tools } from "@/content/tools";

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

        <section className="term" id="tools">
          <Rain />
          <div className="container">
            <h2><span>I built these</span></h2>
            <ul className="tools">
              {tools.map(({ command, name, href, line, art }) => (
                <li className="tool" key={command}>
                  <div className="tool-row">
                    <h3><a href={href}>{name}</a></h3>
                    <p><span>{line}</span></p>
                  </div>
                  <pre aria-hidden="true">{art.slice(1)}</pre>
                </li>
              ))}
            </ul>
            <Prompt />
          </div>
        </section>

        <section className="rack" id="writing">
          <div className="journal"><div className="container">
            <h2 className="rack-title">My writings</h2>
            {/* Plain links: next/link preloads files with "$" in their names, which Cloudflare redirects forever */}
            <ol className="covers">
              {essays.map(({ slug, title, titleFont, stock, ink }, i) => (
                <li className="pasted" key={slug}>
                  <article className="cover" style={{ backgroundColor: stock, color: ink }}>
                    <img src={`/writing/${slug}/cover.webp`} width={1080} height={1440} alt="" loading="lazy" />
                    <h3 className={titleFont}><a href={`/writing/${slug}/`}>{`${i + 1}. ${title}`}</a></h3>
                  </article>
                </li>
              ))}
            </ol>
          </div></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
