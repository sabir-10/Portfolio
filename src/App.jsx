import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Cloud,
  GraduationCap,
  Mail,
  MapPin,
  Medal,
  Menu,
  Moon,
  Network,
  Router,
  Server,
  ShieldCheck,
  Sun,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import NetworkCanvas from "./NetworkCanvas";

// Everything below comes from the LinkedIn profile.
const profile = {
  name: "Afnan Sabir Mohammed",
  headline:
    "Cisco Certified Network Associate | Microsoft Certified Azure Network Engineer Associate",
  location: "Sacramento, California, United States",
  email: "mdafnansabir10@gmail.com",
  linkedin: "https://www.linkedin.com/in/afnan-sabir-mohammed/",
  summary: [
    "Certified Network Engineer. I build and maintain networks that stay up, stay secure, and grow with the business.",
    "I've configured and troubleshot Cisco routers and switches in lab and production environments, from setting up VLANs and routing protocols to securing access and cutting down repeat outages.",
  ],
  topSkills: [
    { label: "Networking", icon: Network },
    { label: "Microsoft Azure", icon: Cloud },
    { label: "Infrastructure", icon: Server },
  ],
  handsOn: [
    { title: "Routing & switching", icon: Router, items: ["OSPF", "EIGRP", "VLANs", "STP"] },
    { title: "Network security", icon: ShieldCheck, items: ["ACLs", "Firewalls", "VPNs"] },
    { title: "Troubleshooting", icon: Wrench, items: ["Finding the root cause quickly and fixing it"] },
    { title: "Automation", icon: Terminal, items: ["Python scripting for routine network tasks"] },
  ],
  experience: [
    {
      role: "Software Engineer Intern",
      org: "California Department of Fish and Wildlife",
      dates: "Jul 2026 – Present",
      skills: ["Networking", "Software Development", "Databases", "Azure DevOps Services"],
      current: true,
    },
    {
      role: "Graduate Teaching Assistant – Java Programming",
      org: "California State University, Sacramento",
      dates: "Jan 2026 – Jul 2026",
      skills: ["Networking", "Java", "Object-Oriented Design", "Data Structures", "Code Review"],
    },
    {
      role: "Software Engineer",
      org: "Cognizant",
      dates: "May 2024 – Jun 2025",
      skills: ["Networking", "Network Engineering", "Network Administration"],
    },
    {
      role: "Research Assistant",
      org: "Osmania University, Hyderabad",
      dates: "Mar 2024 – Jan 2025",
      skills: ["Networking", "Databases", "Infrastructure"],
    },
  ],
  certifications: [
    { name: "Cisco Certified Network Associate Routing and Switching (CCNA)", issuer: "Cisco", badge: "badges/ccna.png" },
    { name: "Microsoft Certified: Azure Network Engineer Associate", issuer: "Microsoft", badge: "badges/azure-network-engineer-associate.png" },
  ],
  education: {
    school: "California State University, Sacramento",
    degree: "Master's degree, Computer Science",
    dates: "Aug 2025 – May 2027",
  },
  honor: { title: "University Gold Medal", forDegree: "Bachelor's degree" },
};

const nav = [
  ["about", "About"],
  ["experience", "Experience"],
  ["certifications", "Certifications"],
  ["education", "Education"],
  ["contact", "Contact"],
];

function LinkedInIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage unavailable: theme just won't be remembered */
    }
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const navIds = nav.map(([id]) => id);

function Navbar() {
  const [dark, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(navIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ThemeIcon = dark ? Sun : Moon;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm font-semibold text-ink" onClick={() => setOpen(false)}>
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-accent/40 text-accent">
            <Network className="h-4 w-4" />
          </span>
          <span>
            afnan<span className="text-accent">.net</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`rounded-md px-3 py-2 text-sm transition ${
                active === id ? "bg-accent/10 text-accent" : "text-muted hover:text-ink"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to day mode" : "Switch to night mode"}
            title={dark ? "Day mode" : "Night mode"}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ThemeIcon className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-line px-6 py-3 md:hidden">
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-3 text-base ${
                active === id ? "bg-accent/10 text-accent" : "text-body"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function SectionTitle({ cmd, children }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-xs text-accent">
        <span className="text-accent-2">afnan@core-rtr</span>
        <span className="text-muted">#</span> {cmd}
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{children}</h2>
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-xl border border-line bg-surface p-6 backdrop-blur transition hover:border-accent/40 ${className}`}>
      {children}
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-body">{children}</span>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section id="top" className="grid-bg relative flex min-h-[88vh] items-center overflow-hidden">
        <NetworkCanvas />
        <div className="hero-fade pointer-events-none absolute inset-0" />
        <div className="hero-fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-32" />
        <div className="relative mx-auto w-full max-w-5xl px-6 pt-24 pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-2/30 bg-accent-2/10 px-3 py-1 font-mono text-xs text-accent-2">
            <span className="link-up h-2 w-2 rounded-full bg-accent-2" />
            Interface up · line protocol up
          </div>
          <h1 className="mt-6 text-5xl font-bold tracking-tight text-ink sm:text-7xl">{profile.name}</h1>
          <p className="mt-5 max-w-3xl font-mono text-sm leading-relaxed text-accent sm:text-base">
            &gt; {profile.headline}
            <span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          </p>
          <p className="mt-4 flex items-center gap-2 text-muted">
            <MapPin className="h-4 w-4" /> {profile.location}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-on-accent transition hover:opacity-90"
            >
              <Mail className="h-4 w-4" /> Email me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg/60 px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-6">
        {/* About */}
        <section id="about" className="py-24">
          <SectionTitle cmd="show running-config | section about">About</SectionTitle>
          <div className="grid gap-10 md:grid-cols-5">
            <div className="space-y-4 text-lg leading-relaxed md:col-span-3">
              {profile.summary.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="md:col-span-2">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Top skills</p>
              <ul className="space-y-3">
                {profile.topSkills.map(({ label, icon: SkillIcon }) => (
                  <li key={label} className="flex items-center gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-ink">
                    <SkillIcon className="h-5 w-5 text-accent" /> {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mb-4 mt-16 font-mono text-xs uppercase tracking-widest text-muted">Hands-on with</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.handsOn.map(({ title, icon: AreaIcon, items }) => (
              <Card key={title}>
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-accent/10 p-2 text-accent">
                    <AreaIcon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold text-ink">{title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((i) => (
                    <Chip key={i}>{i}</Chip>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-24">
          <SectionTitle cmd="traceroute career">Experience</SectionTitle>
          <ol className="relative ml-4 border-l border-dashed border-accent/40">
            {profile.experience.map((job, i) => (
              <li key={job.org} className="relative mb-10 pl-10 last:mb-0">
                <span
                  className={`absolute -left-[13px] top-1 flex h-6 w-6 items-center justify-center rounded-full border bg-bg font-mono text-[10px] ${
                    job.current ? "link-up border-accent-2 text-accent-2" : "border-accent/60 text-accent"
                  }`}
                >
                  {i + 1}
                </span>
                <Card>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-ink">{job.role}</h3>
                    <span className="font-mono text-xs text-accent">{job.dates}</span>
                  </div>
                  <p className="mt-1">{job.org}</p>
                  {job.points && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.skills.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        {/* Certifications */}
        <section id="certifications" className="py-24">
          <SectionTitle cmd="show certifications">Certifications</SectionTitle>
          <div className="grid gap-4 md:grid-cols-2">
            {profile.certifications.map((c) => (
              <Card key={c.name} className="flex items-center gap-5">
                <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-line bg-white p-2.5 shadow-sm">
                  <img
                    src={c.badge}
                    alt={`${c.name} badge`}
                    width="80"
                    height="80"
                    className="max-h-full max-w-full object-contain"
                  />
                </span>
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-accent-2">
                    <ShieldCheck className="h-3.5 w-3.5" /> {c.issuer}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold leading-snug text-ink">{c.name}</h3>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Education & honors */}
        <section id="education" className="py-24">
          <SectionTitle cmd="show education">Education &amp; honors</SectionTitle>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <span className="inline-flex rounded-lg bg-accent/10 p-2 text-accent">
                <GraduationCap className="h-6 w-6" />
              </span>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted">Master's · in progress</p>
              <h3 className="mt-1 text-lg font-semibold text-ink">{profile.education.school}</h3>
              <p className="mt-1">{profile.education.degree}</p>
              <p className="mt-3 font-mono text-xs text-accent">{profile.education.dates}</p>
            </Card>

            <div className="gold-card relative overflow-hidden rounded-xl border p-6">
              <Medal aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 text-gold opacity-10" />
              <span className="inline-flex rounded-lg bg-gold/15 p-2 text-gold">
                <Medal className="h-6 w-6" />
              </span>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-gold">Honor · {profile.honor.forDegree}</p>
              <h3 className="mt-1 text-2xl font-bold text-ink">{profile.honor.title}</h3>
              <p className="mt-2">Received for my {profile.honor.forDegree.toLowerCase()}.</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24">
          <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 via-surface to-accent-2/10 p-10 text-center sm:p-14">
            <p className="font-mono text-xs text-accent">
              <span className="text-accent-2">afnan@core-rtr</span>
              <span className="text-muted">#</span> ping afnan
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">Let's connect</h2>
            <p className="mx-auto mt-3 max-w-md text-muted">Reach out by email or on LinkedIn.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-on-accent transition hover:opacity-90"
              >
                <Mail className="h-4 w-4" /> {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg/60 px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" /> LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
