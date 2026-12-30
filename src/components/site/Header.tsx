"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import clsx from "clsx";
import { DueoraWordmark } from "./DueoraWordmark";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { nav, solutions } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const dropButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        dropButtonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const linkClass = (href: string) =>
    clsx(
      "whitespace-nowrap rounded px-2 py-2 text-[14.5px] transition-colors hover:text-forest xl:px-2.5",
      pathname === href ? "text-forest font-medium" : "text-ink/75",
    );

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 border-b bg-ivory/90 backdrop-blur-md transition-colors",
        scrolled || menu ? "border-ink/10" : "border-transparent",
      )}
    >
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label="Dueora home" className="shrink-0 rounded">
          <DueoraWordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          <Link href="/platform" className={linkClass("/platform")}>
            Platform
          </Link>
          <div className="relative" ref={dropRef}>
            <button
              ref={dropButtonRef}
              type="button"
              aria-expanded={open}
              aria-controls="solutions-menu"
              onClick={() => setOpen((v) => !v)}
              className={clsx(
                "inline-flex items-center gap-1 rounded px-2.5 py-2 text-[14.5px] transition-colors hover:text-forest",
                pathname.startsWith("/solutions") ? "font-medium text-forest" : "text-ink/75",
              )}
            >
              Solutions
              <ChevronDown
                aria-hidden
                className={clsx("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
              />
            </button>
            {open && (
              <div
                id="solutions-menu"
                className="absolute left-1/2 top-full mt-3 w-[26rem] -translate-x-1/2 rounded-lg border border-ink/10 bg-ivory p-2 shadow-[0_24px_60px_-24px_rgba(16,43,41,0.35)]"
              >
                <ul>
                  {solutions.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="block rounded-md px-4 py-3 transition-colors hover:bg-ink/[0.04]"
                      >
                        <span className="block text-[15px] font-medium text-forest">{s.label}</span>
                        <span className="mt-0.5 block text-sm text-muted">{s.blurb}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-1 border-t border-ink/10 px-4 py-3">
                  <Link
                    href="/solutions/individuals"
                    className="text-sm font-medium text-mint-deep underline-offset-4 hover:underline"
                  >
                    Explore payment support →
                  </Link>
                </div>
              </div>
            )}
          </div>
          {nav.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className={linkClass(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="group hidden items-center gap-1 whitespace-nowrap rounded text-[15px] font-semibold text-forest sm:inline-flex"
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-200 group-hover:bg-[length:100%_1.5px]">
              Talk to us
            </span>
            <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-ink/15 lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {menu && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto border-t border-ink/10 bg-ivory lg:hidden"
        >
          <Container className="py-6">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-ink/10 text-lg">
                <li>
                  <Link href="/platform" className="block py-4 font-medium">
                    Platform
                  </Link>
                </li>
                <li className="py-4">
                  <p className="label-mono mb-2 text-muted">Solutions</p>
                  <ul>
                    {solutions.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="block py-2.5 font-medium">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
                {nav.slice(1).map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className="block py-4 font-medium"
                      onClick={() => setMenu(false)}
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 grid gap-3">
              <ButtonLink href="/contact">Talk to us</ButtonLink>
              <ButtonLink href="/platform" variant="secondary">
                Explore the platform
              </ButtonLink>
              <ButtonLink href="/solutions/individuals" variant="ghost">
                Explore payment support →
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
