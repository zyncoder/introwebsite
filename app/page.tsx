import { Footer } from "@/components/footer";
import { Prompt } from "@/components/prompt";
import { Rain } from "@/components/rain";
import { torn } from "@/components/shapes";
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
            <div className="sign"><h2 className="rack-title">Marginalia</h2></div>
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

        <section className="wall" id="wall">
          <svg className="bricks" viewBox="0 0 300 200" aria-hidden="true"><use href="#brickwork" /></svg>
          <svg className="bricks" viewBox="0 0 300 200" aria-hidden="true"><use href="#brickwork" /></svg>
          <svg className="bricks" viewBox="0 0 300 200" aria-hidden="true">
            <defs>
              <clipPath id="hole"><path d="M22 34L70 12L118 22L170 8L214 30L268 26L288 72L272 108L290 146L236 186L188 172L140 192L92 174L48 184L14 140L30 96L10 66Z" /></clipPath>
              <g id="brickwork">
                <g clipPath="url(#hole)">
                  <rect width="300" height="200" className="brick" />
                  <path d="M0 40H300M0 80H300M0 120H300M0 160H300M60 0V40M140 0V40M220 0V40M20 40V80M100 40V80M180 40V80M260 40V80M60 80V120M140 80V120M220 80V120M20 120V160M100 120V160M180 120V160M260 120V160M60 160V200M140 160V200M220 160V200" />
                </g>
                <path className="hole" d="M22 34L70 12L118 22L170 8L214 30L268 26L288 72L272 108L290 146L236 186L188 172L140 192L92 174L48 184L14 140L30 96L10 66Z" />
              </g>
            </defs>
            <use href="#brickwork" />
          </svg>
          {/* What is left of older posters */}
          {[1.25, 0.8].map((ratio, i) => (
            <div className="scrap" key={ratio}><span style={{ aspectRatio: ratio, clipPath: torn(ratio, i + 70, "trbl", 9) }} /></div>
          ))}
          <div className="wall-inner">
            <h2 className="wall-title">The Wall</h2>
            <Wall />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
