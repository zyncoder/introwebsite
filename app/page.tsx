import "./cine.css";
import { Cine } from "@/components/cine";
import { Footer } from "@/components/footer";
// import { Player } from "@/components/player";
import { Prompt } from "@/components/prompt";
import { Rain } from "@/components/rain";
import { Shelf } from "@/components/shelf";
import { Wall } from "@/components/wall";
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
            <h2><span>The Lab</span></h2>
            <p className="term-about"><span>Tools I build</span></p>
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
          <svg aria-hidden="true">
            <filter id="pen" x="-5%" y="-50%" width="110%" height="200%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="4" />
              <feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
          <div className="kiosk">
            <svg className="kiosk-side" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0L100 5V95L0 100Z" />
            </svg>
            <div className="sign">
              <h2 className="rack-title">Marginalia</h2>
              <p>Essays and notes in the margins</p>
            </div>
            <div className="awning">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M3.2 0H96.8L100 100H0Z" /></svg>
            </div>
            <div className="stall">
            {/* Plain links: next/link preloads files with "$" in their names, which Cloudflare redirects forever */}
            <ol className="covers">
              {essays.map(({ slug, title, titleFont, stock, ink }, i) => (
                <li className="shelved" key={slug}>
                  <article className="cover" style={{ backgroundColor: stock, color: ink }}>
                    <img src={`/writing/${slug}/cover.webp`} width={1080} height={1440} alt="" loading="lazy" />
                    <h3 className={titleFont}><a href={`/writing/${slug}/`}>{`${i + 1}. ${title}`}</a></h3>
                  </article>
                </li>
              ))}
            </ol>

            </div>
            <div className="counter" />
            <div className="kiosk-base"><img src="/assets/newsstand/cat.svg" width={330} height={300} alt="A black cat asleep on a stack of newspapers" loading="lazy" /></div>
          </div>
        </section>

        <section className="shelf" id="shelf">
          <h2>The Shelf</h2>
          <Shelf />
        </section>

        <section className="cine" id="cine">
          <Cine />
        </section>

        <section className="wall" id="wall">
          <div className="wall-inner">
            <Wall />
          </div>
        </section>
      </main>
      <Footer />
      {/* The music player is off for now. To bring it back, uncomment this and its import above. */}
      {/* <Player /> */}
    </>
  );
}
