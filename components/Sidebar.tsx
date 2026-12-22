"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { projects, site } from "@/content/site";

export default function Sidebar() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);

  // close the mobile menu whenever the page changes
  useEffect(() => setOpen(false), [pathname]);

  const cls = (href: string) => (pathname === href ? "active" : undefined);

  return (
    <aside className={`sidebar${open ? " is-open" : ""}`}>
      <header className="sidebar-header">
        <Link href="/about" className="logo">
          {site.name}
        </Link>
        <button
          className="hamburger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <i />
          <i />
          <i />
        </button>
      </header>

      <nav className="nav">
        <Link href="/about" className={`page-title ${cls("/about") ?? ""}`}>
          ABOUT
        </Link>
        <ul>
          <li className="gallery-title">
            <Link href="/work" className={cls("/work")}>
              MY WORK
            </Link>
          </li>
          {projects.map((p) => (
            <li key={p.slug} className="project-title">
              <Link href={`/${p.slug}`} className={cls(`/${p.slug}`)}>
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className={`page-title ${cls("/contact") ?? ""}`}>
          CONTACT
        </Link>
      </nav>
    </aside>
  );
}
