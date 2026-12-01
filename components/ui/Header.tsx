"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SearchBar from "./SearchBar";
import WhatsAppButton from "./WhatsAppButton";

const navigation = [
  { label: "Biografia", href: "/biografia" },
  { label: "Lezioni-Spettacolo", href: "/lezioni-spettacolo" },
  { label: "Libri e Scritti", href: "/libri-e-scritti" },
  { label: "I Corsi", href: "/corsi" },
  { label: "Viaggi Letterari", href: "/viaggi-letterari" },
  { label: "Contatti", href: "/contatti" },
];

function NavigationLinks({ scrolled = false, large = false }: { scrolled?: boolean; large?: boolean }) {
  return navigation.map(({ label, href }) => (
    <li key={href}>
      <Link
        href={href}
        className={`flex min-h-11 items-center px-3 font-sans font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue ${
          large ? "text-base" : "py-2 text-sm"
        } ${
          scrolled
            ? "text-dark-blue hover:text-primary-blue"
            : "text-white hover:text-white/75 focus-visible:outline-white"
        }`}
      >
        {label}
      </Link>
    </li>
  ));
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const lightText = !scrolled;

  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const closeWhenOutside = (event: Event) => {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        summaryRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeWhenOutside);
    document.addEventListener("focusin", closeWhenOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeWhenOutside);
      document.removeEventListener("focusin", closeWhenOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b ${
          scrolled
            ? "border-light-blue bg-white"
            : "border-transparent bg-transparent"
        }`}
      />
      <div className="site-container relative flex h-20 items-center justify-between gap-1 sm:gap-3">
        <Link
          href="/"
          className={`inline-flex min-h-11 shrink-0 items-center font-display text-[clamp(1rem,5vw,1.5rem)] font-normal focus-visible:outline-2 focus-visible:outline-offset-2 ${
            lightText ? "text-white focus-visible:outline-white" : "text-dark-blue focus-visible:outline-primary-blue"
          }`}
        >
          Cesare Catà
        </Link>

        <nav aria-label="Navigazione principale" className="hidden 2xl:block">
          <ul className="flex items-center gap-2">
            <NavigationLinks scrolled={!lightText} />
          </ul>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2 2xl:ml-0">
          <SearchBar scrolled={!lightText} />
          <div className="hidden 2xl:block">
            <WhatsAppButton onDark={lightText} />
          </div>
        </div>

        <details ref={menuRef} className="shrink-0 2xl:hidden">
          <summary
            ref={summaryRef}
            aria-label="Menu di navigazione"
            className={`flex h-11 w-11 cursor-pointer list-none items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden ${
              lightText ? "text-white focus-visible:outline-white" : "text-dark-blue focus-visible:outline-primary-blue"
            }`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </summary>
          <nav
            aria-label="Navigazione principale"
            className="panel-enter absolute inset-x-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-light-blue bg-[#f3f8fb] p-4"
            onClick={(event) => {
              if (event.target instanceof Element && event.target.closest("a")) {
                if (menuRef.current) menuRef.current.open = false;
              }
            }}
          >
            <ul className="space-y-0.5">
              <NavigationLinks scrolled large />
            </ul>
            <div className="mt-4">
              <WhatsAppButton />
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
