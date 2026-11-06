"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { primaryNav } from "@/content/navigation";
import { site } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef("");

  function closeMenu() {
    dialog.current?.close();
  }

  useEffect(() => {
    const menu = dialog.current;
    const onResize = () => {
      if (window.innerWidth >= 768) menu?.close();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (menu?.open) document.body.style.overflow = previousOverflow.current;
    };
  }, []);

  if (pathname === "/socials") return null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas">
      <Container>
        <nav aria-label="Primary" className="flex h-20 items-center justify-between gap-6">
          <Logo />
          <ul className="hidden items-center gap-8 md:flex">
            {primaryNav.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center text-sm transition-colors hover:text-ink ${pathname === link.href ? "text-accent" : "text-ink-muted"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <ButtonLink href={site.googlePlayUrl} external>Get Esporta</ButtonLink>
          </div>
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line md:hidden"
            onClick={() => {
              previousOverflow.current = document.body.style.overflow;
              dialog.current?.showModal();
              document.body.style.overflow = "hidden";
            }}
          >
            <Menu size={22} aria-hidden />
          </button>
        </nav>
      </Container>

      <dialog
        ref={dialog}
        id="mobile-navigation"
        aria-label="Navigation menu"
        onClose={() => { document.body.style.overflow = previousOverflow.current; }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
          const first = items[0];
          const last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-canvas p-5 text-ink backdrop:bg-canvas"
      >
        <div className="flex h-10 items-center justify-between">
          <div onClick={closeMenu}><Logo /></div>
          <button type="button" onClick={closeMenu} aria-label="Close navigation menu" className="flex h-11 w-11 items-center justify-center rounded-md border border-line">
            <X size={22} aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-12">
          {primaryNav.map((link, index) => (
            <Link key={link.label} href={link.href} onClick={closeMenu} aria-current={pathname === link.href ? "page" : undefined} className="flex min-h-20 items-center justify-between border-b border-line py-5 font-display text-2xl hover:text-accent">
              {link.label}<span className="font-sans text-xs text-ink-muted">0{index + 1}</span>
            </Link>
          ))}
          <a href={site.googlePlayUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="mt-10 flex min-h-12 items-center justify-center rounded-full bg-accent px-5 font-medium text-canvas">
            Get Esporta
          </a>
        </nav>
      </dialog>
    </header>
  );
}
