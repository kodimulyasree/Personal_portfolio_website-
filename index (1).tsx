import { createFileRoute } from "@tanstack/react-router";
// NOTE: Replace with your own portrait image in src/assets/portrait.jpg
// import portrait from "@/assets/portrait.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alex Rivera — Full-Stack Developer & Designer" },
      { name: "description", content: "Portfolio of Alex Rivera — full-stack engineer building thoughtful web products with React, TypeScript, and Node.js." },
      { property: "og:title", content: "Alex Rivera — Full-Stack Developer" },
      { property: "og:description", content: "Selected projects, skills, and ways to get in touch." },
    ],
  }),
  component: Portfolio,
});

const projects = [
  {
    year: "2025",
    title: "Lumen Analytics",
    blurb: "Real-time product analytics dashboard with sub-second query times over billions of events.",
    stack: ["Next.js", "TypeScript", "ClickHouse", "tRPC"],
    link: "#",
  },
  {
    year: "2024",
    title: "Fieldnote",
    blurb: "A markdown-first knowledge base used by 4k+ researchers, with offline sync and AI search.",
    stack: ["React", "Rust", "SQLite", "WASM"],
    link: "#",
  },
  {
    year: "2024",
    title: "Northwind Pay",
    blurb: "Payments orchestration layer routing across 6 PSPs — reduced auth costs by 22%.",
    stack: ["Node.js", "Postgres", "Stripe", "Temporal"],
    link: "#",
  },
  {
    year: "2023",
    title: "Atlas Maps",
    blurb: "Open-source tile renderer used by city planners — ships interactive 3D maps in 18kb.",
    stack: ["WebGL", "TypeScript", "Vite"],
    link: "#",
  },
];

const skills = [
  { group: "Frontend", items: ["React", "TypeScript", "Tailwind", "Motion", "Vite"] },
  { group: "Backend", items: ["Node.js", "PostgreSQL", "tRPC", "Redis", "Edge functions"] },
  { group: "Craft", items: ["Design systems", "Accessibility", "Perf budgets", "DX"] },
];

function Portfolio() {
  return (
    <div className="min-h-screen text-foreground">
      <Nav />
      <main className="mx-auto max-w-6xl px-6 sm:px-8">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-semibold tracking-tight">
          alex<span className="text-primary">.</span>rivera
        </a>
        <nav className="hidden sm:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#work" className="hover:text-foreground transition-colors">Work</a>
          <a href="#skills" className="hover:text-foreground transition-colors">Skills</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </nav>
        <a
          href="#contact"
          className="text-sm font-medium rounded-full bg-primary text-primary-foreground px-4 py-2 hover:opacity-90 transition-opacity"
        >
          Let's talk
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="pt-20 sm:pt-32 pb-24 sm:pb-40 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
          <span className="inline-block size-2 rounded-full bg-primary animate-pulse" />
          Available for select projects — Q3 2026
        </div>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-semibold leading-[0.95] text-balance">
          Building the quiet,
          <span className="text-muted-foreground"> useful corners </span>
          of the web.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
          I'm Alex — a full-stack developer focused on calm interfaces, fast
          systems, and software that respects the people using it.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#work"
            className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            See selected work →
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
      {/* Portrait image area — add your own image in src/assets/portrait.jpg */}
      <div className="grain relative aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-surface flex items-center justify-center">
        <span className="text-muted-foreground text-sm font-mono">Add your portrait image here</span>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between font-mono text-[10px] uppercase tracking-widest text-foreground/80">
          <span>San Francisco</span>
          <span>37.77°N · 122.41°W</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 border-t border-border grid lg:grid-cols-[1fr_2fr] gap-12">
      <h2 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
        01 — About
      </h2>
      <div className="space-y-6 text-lg leading-relaxed">
        <p>
          For the last <span className="text-primary">eight years</span> I've shipped
          web products across fintech, climate, and developer tools — most recently
          leading the platform team at a Series B analytics startup.
        </p>
        <p className="text-muted-foreground">
          I care about the unglamorous work: the empty states, the keyboard shortcuts,
          the migration that doesn't drop a single byte. When I'm not at a keyboard,
          you'll find me running trails in the Marin Headlands or restoring an
          embarrassingly old Honda.
        </p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-border grid lg:grid-cols-[1fr_2fr] gap-12">
      <h2 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
        02 — Toolkit
      </h2>
      <div className="grid sm:grid-cols-3 gap-8">
        {skills.map((s) => (
          <div key={s.group}>
            <h3 className="font-display text-xl mb-4">{s.group}</h3>
            <ul className="space-y-2 text-muted-foreground">
              {s.items.map((i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-primary text-xs">▸</span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="work" className="py-24 border-t border-border">
      <div className="grid lg:grid-cols-[1fr_2fr] gap-12 mb-12">
        <h2 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
          03 — Selected work
        </h2>
        <p className="text-2xl font-display text-balance">
          A few projects I'm proud of — happy to share more in conversation.
        </p>
      </div>
      <ul className="divide-y divide-border border-y border-border">
        {projects.map((p) => (
          <li key={p.title}>
            <a
              href={p.link}
              className="group grid grid-cols-[auto_1fr_auto] gap-6 items-baseline py-8 px-2 hover:bg-secondary/40 transition-colors"
            >
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {p.year}
              </span>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-muted-foreground max-w-2xl">{p.blurb}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono uppercase tracking-wider px-2 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 border-t border-border text-center">
      <p className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-6">
        04 — Contact
      </p>
      <h2 className="font-display text-5xl sm:text-7xl font-semibold text-balance max-w-3xl mx-auto">
        Have a project in mind?
      </h2>
      <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
        I take on a handful of engagements each year. The best way to reach me
        is email — I reply within 48 hours.
      </p>
      <a
        href="mailto:hello@alexrivera.dev"
        className="mt-10 inline-block font-display text-3xl sm:text-5xl underline decoration-primary decoration-2 underline-offset-8 hover:text-primary transition-colors break-all"
      >
        hello@alexrivera.dev
      </a>
      <div className="mt-12 flex justify-center gap-6 text-sm text-muted-foreground">
        <a href="#" className="hover:text-foreground">GitHub</a>
        <a href="#" className="hover:text-foreground">LinkedIn</a>
        <a href="#" className="hover:text-foreground">Read.cv</a>
        <a href="#" className="hover:text-foreground">X</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 py-8 flex flex-col sm:flex-row justify-between gap-2 text-xs font-mono text-muted-foreground">
        <span>© 2026 Alex Rivera. Hand-built in San Francisco.</span>
        <span>Last updated · June 2026</span>
      </div>
    </footer>
  );
}
