"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { navItems } from "@/lib/siteData";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    const isDark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark);
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch {}
    setDark(!dark);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_80%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-8">
        <a href="#top" aria-label="Sanchay Finserv, back to top">
          <Image src={dark ? "/sanchay-finserv-logo-light.svg" : "/sanchay-finserv-logo.svg"} alt="Sanchay Finserv" width={160} height={44} priority />
        </a>
        <nav aria-label="Main navigation" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-20 flex-col gap-4 bg-[var(--bg)] p-6 md:static md:flex md:flex-row md:gap-8 md:p-0`}>
          {navItems.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="navlink text-sm font-semibold">{n.label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggle} aria-label="Toggle theme" className="p-2">{dark ? <FiSun /> : <FiMoon />}</button>
          <a href="#contact" className="pill">Let&apos;s talk</a>
          <button type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="p-2 md:hidden">{open ? <FiX /> : <FiMenu />}</button>
        </div>
      </div>
    </header>
  );
}
