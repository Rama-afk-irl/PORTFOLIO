"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Eye,
  FileJson,
  Mail,
  Moon,
  Printer,
  Search,
  Send,
  Sun,
  X,
} from "lucide-react";
import {
  EXPERIENCE,
  PROFILE,
  PROFILE_JSON_SNAPSHOT,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "AI / ML",
  "Automation",
  "Algorithms",
];

const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

export default function PortfolioPage() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [year, setYear] = useState<number>(2026);
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [botField, setBotField] = useState("");
  const [contactStatus, setContactStatus] = useState<
    "idle" | "sending" | "sent" | "error" | "cooldown"
  >("idle");

  const formattedJson = useMemo(
    () => JSON.stringify(PROFILE_JSON_SNAPSHOT, null, 2),
    []
  );

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio_theme");
    const initial: "light" | "dark" =
      saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", initial);

    const frame = window.requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
      setTheme(initial);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setSelectedProject(null);
        setResumeOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      window.localStorage.setItem("portfolio_theme", next);
      return next;
    });
  }, []);

  function handleCopyEmail() {
    navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  }

  async function handleContactSubmit(e: FormEvent) {
    e.preventDefault();

    if (botField.trim() !== "") return;

    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      return;
    }

    const lastSent = Number(
      window.localStorage.getItem("portfolio_last_contact") || "0"
    );
    if (Date.now() - lastSent < COOLDOWN_MS) {
      setContactStatus("cooldown");
      return;
    }

    if (!PROFILE.contactEndpoint) {
      const subject = encodeURIComponent(
        `Portfolio message from ${contactName.trim()}`
      );
      const body = encodeURIComponent(
        `${contactMessage.trim()}\n\nFrom: ${contactName.trim()} (${contactEmail.trim()})`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setContactStatus("sent");
      return;
    }

    setContactStatus("sending");
    try {
      const res = await fetch(PROFILE.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          message: contactMessage.trim(),
          _gotcha: botField,
        }),
      });
      if (!res.ok) throw new Error("Failed");

      window.localStorage.setItem("portfolio_last_contact", String(Date.now()));
      setContactStatus("sent");
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    } catch {
      setContactStatus("error");
    }
  }

  const filteredProjects = useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const commandItems = useMemo(() => {
    const base = [
      { label: "Go to Projects", action: () => scrollToSection("projects") },
      { label: "Go to Experience", action: () => scrollToSection("experience") },
      { label: "Go to Skills", action: () => scrollToSection("skills") },
      { label: "Go to Contact", action: () => scrollToSection("contact") },
      { label: "View Resume Modal", action: () => setResumeOpen(true) },
      {
        label: "Print / Save Single-Page Resume",
        action: () => window.print(),
      },
      { label: "Toggle Dark / Light Theme", action: toggleTheme },
      ...PROJECTS.map((project) => ({
        label: `Project: ${project.title}`,
        action: () => setSelectedProject(project),
      })),
    ];
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter((item) => item.label.toLowerCase().includes(q));
  }, [cmdQuery, toggleTheme]);

  const officeTools = useMemo(
    () =>
      SKILL_GROUPS.flatMap((g) => g.items).filter((item) =>
        item.toLowerCase().includes("office")
      ),
    []
  );

  return (
    <div className="min-h-screen">
      <header
        className="no-print sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          borderColor: "var(--border)",
          background:
            theme === "dark"
              ? "rgba(11, 15, 25, 0.85)"
              : "rgba(248, 250, 252, 0.85)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#" className="text-lg font-bold tracking-tight">
            {PROFILE.name}
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#projects" className="hover:text-blue-500">
              Projects
            </a>
            <a href="#experience" className="hover:text-blue-500">
              Experience
            </a>
            <a href="#skills" className="hover:text-blue-500">
              Skills
            </a>
            <a href="#contact" className="hover:text-blue-500">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="muted-surface hidden items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium sm:inline-flex"
              aria-label="Open command palette"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="rounded border border-current/20 px-1 text-[10px] opacity-70">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="muted-surface inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
              title="View or Print Resume"
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="muted-surface inline-flex h-8 w-8 items-center justify-center rounded-lg"
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12">
        <section
          className="relative mb-16 overflow-hidden rounded-3xl border px-6 py-8 lg:px-8 lg:py-10"
          style={{ borderColor: "var(--border)" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 w-[44%] rounded-2xl border p-5 font-mono text-[11.5px] leading-relaxed"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface-muted)",
              color: "var(--text)",
              opacity: theme === "dark" ? 0.55 : 0.72,
            }}
          >
            <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-blue-500">
              <FileJson className="h-3.5 w-3.5" />
              <span>profile.json</span>
            </div>
            <pre className="whitespace-pre-wrap break-words">
              <code>{formattedJson}</code>
            </pre>
          </div>

          <div className="relative z-10 max-w-xl">
            <div
              className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Open to Software Developer Roles · {PROFILE.location}</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Hi, I&apos;m {PROFILE.name}.
            </h1>
            <p
              className="mt-2 text-xl font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              {PROFILE.role}
            </p>
            <p
              className="mt-5 text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {PROFILE.bio}
            </p>

            <div className="no-print mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Explore Projects
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="muted-surface inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
              >
                <Eye className="h-4 w-4" />
                View Resume
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="muted-surface inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
              >
                <Code2 className="h-4 w-4" />
                GitHub ({PROFILE.githubHandle})
              </a>
            </div>
          </div>
        </section>

        <section id="projects" className="mb-20 scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Featured Projects
              </h2>
              <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
                Click any project to open its full case study and architecture
                notes.
              </p>
            </div>

            <div className="no-print flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    category === cat
                      ? "bg-blue-600 text-white"
                      : "muted-surface hover:opacity-80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="card-surface group flex cursor-pointer flex-col rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-blue-500/60"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    {project.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                <h3 className="mb-2 text-base font-bold group-hover:text-blue-500">
                  {project.title}
                </h3>

                <p
                  className="mb-4 flex-1 text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="muted-surface rounded-md px-2 py-0.5 text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="muted-surface rounded-md px-2 py-0.5 text-[11px] font-medium">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="mb-20 scroll-mt-24">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">
            Experience &amp; Education
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {EXPERIENCE.map((item) => (
              <div
                key={item.role + item.org}
                className="card-surface rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold">{item.role}</h3>
                    <p className="text-sm font-medium text-blue-500">
                      {item.org}
                    </p>
                  </div>
                  <span className="muted-surface rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                    {item.period}
                  </span>
                </div>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="mb-20 scroll-mt-24">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">
            Technical Skills
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="card-surface rounded-2xl p-5">
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-500">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="muted-surface rounded-lg px-3 py-1 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="no-print mb-12 scroll-mt-24">
          <div className="card-surface grid gap-8 rounded-2xl p-6 md:grid-cols-2 md:p-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Get in Touch</h2>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                Looking for a software developer role, collaboration, or want to
                talk about a project? Send a message or copy my email directly.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <Mail className="h-4 w-4 text-blue-500" />
                  <span className="font-medium">{PROFILE.email}</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="muted-surface inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-blue-500 hover:underline"
                >
                  <Code2 className="h-4 w-4" />
                  github.com/{PROFILE.githubHandle}
                </a>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                type="text"
                name="_gotcha"
                value={botField}
                onChange={(e) => setBotField(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Priya Nair"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="muted-surface w-full rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="e.g. priya@company.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="muted-surface w-full rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Share role details, project ideas, or questions..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="muted-surface w-full rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400"
                />
              </div>

              <button
                type="submit"
                disabled={contactStatus === "sending"}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {contactStatus === "sending" ? "Sending..." : "Send Message"}
              </button>
              {contactStatus === "sent" && (
                <p className="text-xs font-medium text-emerald-500">
                  {PROFILE.contactEndpoint
                    ? "Message sent successfully!"
                    : "Opened your email client to finish sending."}
                </p>
              )}
              {contactStatus === "cooldown" && (
                <p className="text-xs font-medium text-amber-500">
                  You&apos;ve already sent a message recently. Please wait 24
                  hours or copy {PROFILE.email} directly.
                </p>
              )}
              {contactStatus === "error" && (
                <p className="text-xs font-medium text-red-500">
                  Could not send right now. Please use the email copy button.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer
        className="border-t py-6 text-center text-xs"
        style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
      >
        <p>
          © {year} {PROFILE.name} · Built with Next.js · Deployed on Vercel
        </p>
      </footer>

      {resumeOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setResumeOpen(false);
          }}
        >
          <div className="card-surface max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8">
            <div
              className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b pb-4"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  {PROFILE.name}
                </h2>
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  {PROFILE.role} · {PROFILE.location} · {PROFILE.email} ·
                  github.com/{PROFILE.githubHandle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="muted-surface rounded-lg p-2"
                  aria-label="Close resume"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-5 text-sm">
              <section>
                <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-blue-500">
                  Summary
                </h3>
                <p style={{ color: "var(--text-muted)" }}>{PROFILE.bio}</p>
              </section>

              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-500">
                  Experience &amp; Education
                </h3>
                <div className="space-y-2.5">
                  {EXPERIENCE.map((item) => (
                    <div key={item.role + item.org}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-bold">
                          {item.role} —{" "}
                          <span className="font-semibold text-blue-500">
                            {item.org}
                          </span>
                        </span>
                        <span
                          className="text-xs"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {item.period}
                        </span>
                      </div>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.details}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-500">
                  Selected Projects
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {PROJECTS.slice(0, 4).map((project) => (
                    <div
                      key={project.id}
                      className="muted-surface rounded-xl p-3"
                    >
                      <div className="text-xs font-bold">{project.title}</div>
                      <div
                        className="mt-1 text-[11px] leading-snug"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {project.summary}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-blue-500">
                    Technical Stack
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {SKILL_GROUPS.filter((g) => g.label !== "Databases & Tools")
                      .flatMap((g) => g.items)
                      .join(" · ")}
                  </p>
                </div>
                <div>
                  <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-blue-500">
                    Certifications &amp; Tools
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    freeCodeCamp Python · MySQL · Git/GitHub · VS Code ·
                    UiPath Studio
                    {officeTools.length > 0 ? ` · ${officeTools.join(", ")}` : ""}
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {selectedProject && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="card-surface max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">
                  {selectedProject.category}
                </span>
                <h3 className="mt-1 text-xl font-bold">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="muted-surface rounded-lg p-1.5"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm leading-relaxed">
              <div>
                <h4 className="mb-1 font-bold">Problem</h4>
                <p style={{ color: "var(--text-muted)" }}>
                  {selectedProject.problem}
                </p>
              </div>
              <div>
                <h4 className="mb-1 font-bold">Solution</h4>
                <p style={{ color: "var(--text-muted)" }}>
                  {selectedProject.solution}
                </p>
              </div>
              <div>
                <h4 className="mb-1.5 font-bold">Key Highlights</h4>
                <ul
                  className="list-disc space-y-1 pl-5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {selectedProject.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="muted-surface rounded-md px-2.5 py-1 text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Code2 className="h-4 w-4" />
                  View Source
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="muted-surface inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {cmdOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-24 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCmdOpen(false);
          }}
        >
          <div className="card-surface w-full max-w-lg overflow-hidden rounded-2xl">
            <div
              className="flex items-center gap-2 border-b px-4 py-3"
              style={{ borderColor: "var(--border)" }}
            >
              <Search className="h-4 w-4 opacity-60" />
              <input
                autoFocus
                type="text"
                placeholder="Jump to a section, project, or action..."
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="text-xs opacity-60"
              >
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {commandItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.action();
                    setCmdOpen(false);
                    setCmdQuery("");
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-blue-500/10"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}