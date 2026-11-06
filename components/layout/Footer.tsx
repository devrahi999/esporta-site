"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { footerNav } from "@/content/navigation";
import { site } from "@/content/site";

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/socials") return null;
  return (
    <footer className="border-t border-line bg-canvas">
      <Container className="pb-8 pt-16 lg:pt-20">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-[17rem] text-sm leading-7 text-ink-muted">
              A place for your game.<br />
              A connection to your community.
            </p>
            <a href={`mailto:${site.contactEmail}`} className="text-link mt-4">
              {site.contactEmail}
            </a>
          </div>
          {footerNav.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                {column.title}
              </h2>
              <ul className="mt-5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center py-2 text-sm text-ink transition-colors hover:text-accent">{link.label}</a>
                    ) : (
                      <Link href={link.href} className="inline-flex min-h-11 items-center py-2 text-sm text-ink transition-colors hover:text-accent">{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-7 text-xs leading-6 text-ink-muted sm:flex-row sm:justify-between">
          <p>{site.copyright}</p>
          <p>Built around the people behind the game.</p>
        </div>
      </Container>
    </footer>
  );
}
