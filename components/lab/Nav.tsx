"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StoreMenu } from "./StoreMenu";
import { useEffect, useRef, useState } from "react";

import { LAB_PAGES, LAB_URL, storyHref } from "@/lib/lab/site";

function isCurrent(path: string, href: string) {
  const p = path.replace(/\/$/, "") || "/";
  return href === "/" ? p === href : p === href || p.startsWith(href + "/");
}

// the story version of the landing page has its own, shorter bar (owner, 2026-11-24):
// [logo] [Home | Curriculum | Our Workshop | More | Contact] [Sign in] (owner, 2026-12-01: Our Workshop, called Resources until 2026-12-17, = CominiTube (Videos until then), Animoos and Blog,
// More = Our story and Our approach; each menu item has an icon tile and a line under its name)
const CONTACT = "/cominilab/contact";
const STORY_MAIN = ["/cominilab", "/cominilab/curriculum", CONTACT];

type MenuItem = { href: string; label: string; line: string; tint: string; ink: string; icon: string };
const STORY_MENUS: { label: string; items: MenuItem[] }[] = [
  {
    label: "Our Workshop",
    items: [
      { href: "/resources/videos", label: "CominiTube", line: "Free videos for ages 2 to 12", tint: "#E8F7F6", ink: "#2E8E8A", icon: "M3.5 6.5h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM16.5 10.5l5-3v9l-5-3" },
      { href: "/animoos", label: "Animoos", line: "A card game for little readers", tint: "#FFF1E0", ink: "#B8651B", icon: "M4 7.5l8-2.2 3.4 12.4-8 2.2zM14 5.5l6 1.6-3.2 11.8" },
      { href: "/blog", label: "Blog", line: "Notes for parents on learning and schooling", tint: "#FFF9DB", ink: "#8A6D00", icon: "M5 3.5h10l4 4v13H5zM15 3.5v4h4M8.5 12h7M8.5 16h7" },
    ],
  },
  {
    label: "More",
    items: [
      { href: "/our-story", label: "Our story", line: "Who we are and why we started", tint: "#F0ECFF", ink: "#6A4FD6", icon: "M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z" },
      { href: "/approach", label: "Our approach", line: "How children learn with CominiLab", tint: "#FFEEF6", ink: "#C23D7D", icon: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3z" },
    ],
  },
];

function MenuIcon({ item }: { item: MenuItem }) {
  return (
    <span className="lab-menu-ico" style={{ background: item.tint }} aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d={item.icon} stroke={item.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  );
}

function StoryMenu({ path, label, items }: { path: string; label: string; items: MenuItem[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", off);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("pointerdown", off); window.removeEventListener("keydown", key); };
  }, [open]);
  const here = items.some((it) => isCurrent(path, it.href));
  return (
    <div className="lab-more" ref={box}>
      <button type="button" className="lab-more-btn" aria-expanded={open} aria-haspopup="true" data-here={here || undefined} onClick={() => setOpen((o) => !o)}>
        {label}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open ? (
        <div className="lab-more-menu lab-more-menu-rich">
          {items.map((it) => (
            <Link key={it.href} href={`${it.href}/`} aria-current={isCurrent(path, it.href) ? "page" : undefined} onClick={() => setOpen(false)}>
              <MenuIcon item={it} />
              <span className="lab-menu-name">{it.label}</span>
              <span className="lab-menu-line">{it.line}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function LabNav() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  // the phone and tablet menu opens over the page (owner, 2026-11-27): the page dims behind it and stops scrolling;
  // a tap on the dimmed page or Escape closes it, and it closes by itself if the screen grows past the menu's width
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1100px)");
    const grew = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", key);
    wide.addEventListener("change", grew);
    return () => { root.style.overflow = prev; window.removeEventListener("keydown", key); wide.removeEventListener("change", grew); };
  }, [open]);
  const story = true; // the whole site is the story version now (short URLs, owner 2026-11-26)
  if (story) {
    const mainPages = LAB_PAGES.filter((p) => STORY_MAIN.includes(p.href));
    const barLink = (p: (typeof LAB_PAGES)[number]) => <Link key={p.href} href={storyHref(p.href)} aria-current={isCurrent(path, storyHref(p.href)) ? "page" : undefined}>{p.label}</Link>;
    return (
      <header className={`lab-nav lab-nav-story${open ? " menu-open" : ""}`}>
        <div className="lab-wrap lab-nav-in">
          <Link className="lab-logo-link" href="/" aria-label="CominiLab home">
            <img className="lab-logo" src="/lab/logo.png" alt="CominiLab" width={92} height={44} />
          </Link>
          <nav className="lab-nav-links" aria-label="Main">
            {/* the page you're on is marked yellow, like the two menus when you're in one of theirs (owner, 2026-12-01);
                Contact comes last, after the menus (owner, 2026-12-17) */}
            {mainPages.filter((p) => p.href !== CONTACT).map(barLink)}
            {STORY_MENUS.map((m) => <StoryMenu key={m.label} path={path} label={m.label} items={m.items} />)}
            {mainPages.filter((p) => p.href === CONTACT).map(barLink)}
          </nav>
          <StoreMenu />
          <a className="lab-btn lab-btn-white lab-btn-sm lab-nav-cta" href={LAB_URL}>Sign in</a>
          <button ref={menuBtn} type="button" className="lab-menu-btn" aria-expanded={open} aria-controls="lab-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
        {/* always in the page so it can slide out as well as in; closed, it is hidden and inert */}
        <div className="lab-menu-scrim" data-open={open || undefined} aria-hidden="true" onClick={() => setOpen(false)} />
        <nav id="lab-menu" className="lab-menu" aria-label="Main" data-open={open || undefined} inert={!open}>
          {STORY_MAIN.map((h) => LAB_PAGES.find((p) => p.href === h)!).map((p) => (
            <Link key={p.href} href={storyHref(p.href)} aria-current={isCurrent(path, storyHref(p.href)) ? "page" : undefined} onClick={() => setOpen(false)}>{p.label}</Link>
          ))}
          {/* Resources and More as two labelled groups (owner, 2026-12-01) */}
          {STORY_MENUS.map((m) => (
            <div key={m.label} className="lab-menu-group" role="group" aria-label={m.label}>
              <p className="lab-menu-label" aria-hidden="true">{m.label}</p>
              {m.items.map((it) => (
                <Link key={it.href} href={`${it.href}/`} aria-current={isCurrent(path, it.href) ? "page" : undefined} onClick={() => setOpen(false)}>{it.label}</Link>
              ))}
            </div>
          ))}
          <a className="lab-btn lab-btn-teal" href={LAB_URL}>Sign in</a>
        </nav>
      </header>
    );
  }

  return (
    <header className="lab-nav">
      <div className="lab-wrap lab-nav-in">
        <Link className="lab-logo-link" href="/cominilab" aria-label="CominiLab home">
          <img className="lab-logo" src="/lab/logo.png" alt="CominiLab" width={92} height={44} />
        </Link>
        <nav className="lab-nav-links" aria-label="Main">
          {LAB_PAGES.map((p) => (
            <Link key={p.href} href={p.href} aria-current={isCurrent(path, p.href) ? "page" : undefined}>
              {p.label}
            </Link>
          ))}
        </nav>
        <a className="lab-btn lab-btn-teal lab-btn-sm lab-nav-cta" href={LAB_URL}>Start the free check</a>
        <button
          type="button"
          className="lab-menu-btn"
          aria-expanded={open}
          aria-controls="lab-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="lab-menu" className="lab-menu" aria-label="Main">
          {LAB_PAGES.map((p) => (
            <Link key={p.href} href={p.href} aria-current={isCurrent(path, p.href) ? "page" : undefined}>
              {p.label}
            </Link>
          ))}
          <a className="lab-btn lab-btn-teal" href={LAB_URL}>Start the free check</a>
        </nav>
      )}
    </header>
  );
}
