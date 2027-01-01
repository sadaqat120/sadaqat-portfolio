"use client";

import Link from "next/link";
import { useState } from "react";

type Area = { id: string; name: string; line: string; tools: string[]; proof: { slug: string; label: string }[] };

// What I build, by area. Every "used in" link points to a real case study on this site.
const AREAS: Area[] = [
  {
    id: "fullstack",
    name: "Full-stack web apps",
    line: "Next.js and MERN apps from database to UI: auth, roles, dashboards, payments and admin tools.",
    tools: ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs"],
    proof: [
      { slug: "mybuildhub", label: "MyBuildHub, MERN SaaS" },
      { slug: "partner-platform", label: "Partner platform with Stripe" },
      { slug: "loomsight", label: "Loomsight QC portal" },
    ],
  },
  {
    id: "ai",
    name: "AI and LLM features",
    line: "Assistants and advisors that answer only from a business's own data, with schema-checked output and tests.",
    tools: ["OpenAI", "Gemini", "Prompt and schema design", "Product matching", "Multi-step AI workflows"],
    proof: [
      { slug: "forgeai", label: "ForgeAI website builder" },
      { slug: "ai-product-advisor", label: "AI product advisor" },
      { slug: "after-hours-assistant", label: "After-hours assistant" },
    ],
  },
  {
    id: "automation",
    name: "Automation and integrations",
    line: "Connecting the tools a business already pays for, so work moves without copy-paste.",
    tools: ["Python", "n8n", "Stripe webhooks", "Odoo", "Shopify", "WooCommerce", "GitHub Actions"],
    proof: [
      { slug: "n8n-lead-agent", label: "n8n lead agent, 35 of 35 checks" },
      { slug: "odoo-receipt-control", label: "Receipt control in Odoo" },
      { slug: "partner-platform", label: "Signed Stripe webhooks" },
      { slug: "harikube", label: "PR bot and scoring" },
    ],
  },
  {
    id: "web",
    name: "Websites, speed and SEO",
    line: "Fast, accessible sites and fixes on live ones, in more than one language, without breaking the design.",
    tools: ["Next.js", "WordPress", "Tailwind", "Lighthouse", "Search Console"],
    proof: [
      { slug: "hilster-betonwerken", label: "Hilster Betonwerken, live" },
      { slug: "thepeoplerating", label: "ThePeopleRating, Lighthouse 100" },
      { slug: "druglab118-campus-check", label: "DrugLab118 Campus Check" },
    ],
  },
  {
    id: "quality",
    name: "Testing and quality",
    line: "Code that is checked before a client sees it: unit tests, browser tests, accessibility and security headers.",
    tools: ["Vitest", "Playwright", "Accessibility checks", "Security headers", "Row-Level Security"],
    proof: [
      { slug: "forgeai", label: "161 automated tests" },
      { slug: "partner-platform", label: "22/22 end-to-end checks" },
      { slug: "after-hours-assistant", label: "Playwright test suite" },
    ],
  },
];

export default function StackExplorer() {
  const [active, setActive] = useState(AREAS[0].id);
  const a = AREAS.find((x) => x.id === active)!;
  return (
    <div className="stackx">
      <div className="stackx-tabs" role="tablist" aria-label="What I build">
        {AREAS.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={x.id === active}
            aria-controls="stackx-panel"
            className={x.id === active ? "on" : ""}
            onClick={() => setActive(x.id)}
          >
            <span className="stackx-num">0{i + 1}</span>
            {x.name}
          </button>
        ))}
      </div>
      <div className="stackx-panel" id="stackx-panel" role="tabpanel" aria-labelledby={`tab-${a.id}`} key={a.id}>
        <h3>{a.name}</h3>
        <p>{a.line}</p>
        <ul className="stackx-tools">
          {a.tools.map((t, i) => <li key={t} style={{ animationDelay: `${i * 45}ms` }}>{t}</li>)}
        </ul>
        <span className="tile-k">Used in</span>
        <div className="stackx-proof">
          {a.proof.map((p) => (
            <Link key={p.slug + p.label} href={`/work/${p.slug}`}>{p.label}<span aria-hidden="true"> →</span></Link>
          ))}
        </div>
      </div>
    </div>
  );
}
