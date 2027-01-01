import Link from "next/link";
import { featured, person, projects, quotes, services } from "@/lib/content";
import WorkRow from "@/components/WorkRow";
import Stage from "@/components/Stage";
import StackExplorer from "@/components/StackExplorer";
import Count from "@/components/Count";
import { cvHref, hasCv } from "@/lib/cv";



const topQuotes = quotes.filter((q) => ["Dennis Hilster", "Michael A. Campbell, Ed.D.", "Alexandre Konioukhov"].includes(q.name));

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="hero-portrait" aria-hidden="true"><img src="/sadaqat-lg.webp" alt="" width={920} height={920} fetchPriority="low" /></div>
        <div className="wrap hero-grid">
          <div>
            <div className="me">
              <img src="/sadaqat.webp" alt="Sadaqat Rasool" width={64} height={64} />
              <div>
                <strong>Sadaqat Rasool</strong>
                <span>Full-Stack &amp; AI Software Engineer</span>
                <p className="status"><i aria-hidden="true" />Open to remote roles and new projects</p>
              </div>
            </div>
            <h1>I build web apps and AI features that <span className="grad-text">work on real data.</span></h1>
            <p className="lede">
              I&apos;m Sadaqat, a full-stack and AI software engineer (Next.js, React, TypeScript, Node.js, Python, LLMs). I&apos;ve shipped a SaaS platform for a company in Sydney,
              websites for Dutch businesses, a campus safety check for DrugLab118 and my own AI website builder. I also build previews of AI product advisors that answer only from a business&apos;s real catalogue.
            </p>
            <div className="btn-row">
              <Link className="btn btn-solid" href="/work">See my work</Link>
              <Link className="btn btn-line" href="/contact">Get in touch</Link>
            </div>
            <p className="hero-foot">Based in {person.location}. {person.hours}.</p>
          </div>
          <Stage />
        </div>
      </section>

      <section className="dash" aria-label="Results at a glance">
        <div className="wrap">
          <div className="dash-head">
            <span className="eyebrow">Results at a glance</span>
            <h2>Shipped, tested and checked by real clients.</h2>
          </div>
          <div className="bento">
            <div className="tile tile-wide">
              <span className="tile-k">Building for clients</span>
              <span className="tile-n">Since 2024</span>
              <p>Fiverr orders, direct clients, remote contracts and LinkedIn projects: websites, web apps, AI features, automation and fixes. The case studies on this site are a selection.</p>
              <div className="thumbs">
                {projects.filter((p) => p.cover).slice(0, 6).map((p) => (
                  <Link key={p.slug} href={`/work/${p.slug}`} aria-label={p.title}>
                    <img src={p.cover!.src} alt="" width={1440} height={900} loading="lazy" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="tile">
              <span className="tile-k">Countries</span>
              <span className="tile-n"><Count to={6} /></span>
              <p>Clients in the Netherlands, the US, UK, Ireland, Belgium and Australia.</p>
            </div>
            <div className="tile">
              <span className="tile-k">Automated tests</span>
              <span className="tile-n"><Count to={161} /></span>
              <p>In ForgeAI, my AI website builder.</p>
            </div>
            <div className="tile">
              <span className="tile-k">End-to-end checks</span>
              <span className="tile-n"><Count to={22} />/22</span>
              <div className="meter" aria-hidden="true"><i style={{ width: "100%" }} /></div>
              <p>Stripe partner platform, signed webhooks included.</p>
            </div>
            <div className="tile tile-stars">
              <span className="tile-k">Reviews</span>
              <span className="tile-n"><Count to={14} /> <small>five-star on Fiverr</small></span>
              <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
              <p><Count to={6} /> public recommendations on LinkedIn, from clients and a CTO.</p>
            </div>
            <div className="tile tile-ring">
              <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" className="ring-bg" /><circle cx="60" cy="60" r="50" className="ring-fg" pathLength={100} strokeDasharray="100 100" /></svg>
              <div><span className="tile-n"><Count to={100} suffix="%" /> <small>correct</small></span><p>My AI product advisor, a working preview for a Dutch webshop, got 45 of 45 test questions right, and every answer came from the real catalogue.</p></div>
            </div>
          </div>
          <div className="marquee" aria-label="Tools I work with">
            <div className="marquee-track">
              {[0, 1].map((k) => (
                <ul key={k} aria-hidden={k === 1 ? true : undefined}>
                  {["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "MongoDB", "Supabase", "Stripe", "OpenAI and Gemini", "Odoo", "n8n", "Tailwind", "Vercel", "Playwright"].map((t) => <li key={t}>{t}</li>)}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section stack-sec">
        <div className="wrap">
          <div className="section-head">
            <h2>What I build</h2>
            <p>One engineer across the whole product: frontend, backend, database, AI and the tests that keep it working. Pick an area to see the tools and the projects that prove it.</p>
          </div>
          <StackExplorer />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Selected work</h2>
            <p>Real products with real data. Watch each one working, or read how it was built.</p>
          </div>
          <div className="work-list">
            {featured.slice(0, 8).map((p) => <WorkRow key={p.slug} p={p} />)}
          </div>
          <p style={{ marginTop: 48 }}><Link className="text-link" href="/work">All projects, including client fixes and open source</Link></p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap doors">
          <div className="door door-hire">
            <h2>Hiring a developer?</h2>
            <p>I&apos;m looking for a long-term remote role, full-time or contract, with a product team in Europe, the UK, the US or Australia.</p>
            <ul>
              <li>Next.js, React, TypeScript, Node.js, PostgreSQL and MongoDB</li>
              <li>AI features that are tested on real data</li>
              <li>Used to working alone with clients across time zones</li>
            </ul>
            <div className="btn-row" style={{ marginTop: 8 }}>
              <Link className="btn btn-solid" href="/about">Experience and CV</Link>
              {hasCv && <a className="btn btn-line" href={cvHref} target="_blank" rel="noopener">View my CV (PDF)<span className="sr"> (opens in a new tab)</span></a>}
            </div>
          </div>
          <div className="door door-client">
            <h2>Need something built?</h2>
            <p>Websites, web apps, AI assistants and fixes for live sites. Fixed prices, and for small jobs you pay once it&apos;s live and you&apos;re happy.</p>
            <ul>
              {services.slice(0, 4).map((s) => <li key={s.id}>{s.name}, {s.price}</li>)}
            </ul>
            <div className="btn-row" style={{ marginTop: 8 }}>
              <Link className="btn btn-line" href="/services">Services and prices</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>What clients say</h2>
            <p>6 recommendations on LinkedIn, 14 five-star reviews on Fiverr and 2 public client credits. Every one is real and you can check the original.</p>
          </div>
          <div className="quotes">
            {topQuotes.map((q) => (
              <figure className="quote" key={q.name}>
                <blockquote>&ldquo;{q.text}&rdquo;</blockquote>
                <figcaption><b>{q.name}</b><span>{q.role}. {q.source}.</span></figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: 32 }}><Link className="text-link" href="/reviews">Read all reviews and see the original screenshots</Link></p>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Tell me what you&apos;re working on. I&apos;ll reply within a day.</h2>
          <div className="btn-row">
            <a className="btn btn-solid" href={`mailto:${person.email}`}>Email me</a>
            <a className="btn btn-line" href={person.linkedin} target="_blank" rel="noopener">Message me on LinkedIn</a>
            {hasCv && <a className="btn btn-line" href={cvHref} download="Sadaqat_Rasool_CV.pdf">Download CV</a>}
          </div>
        </div>
      </section>
    </>
  );
}
