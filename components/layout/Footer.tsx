import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { StoreBadge } from "@/components/ui/StoreBadge";
import { footerNav } from "@/content/navigation";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
              The esports ecosystem built for the community.
            </p>
            <div className="mt-6 flex flex-wrap items-start gap-x-5 gap-y-4">
              <StoreBadge store="googlePlay" />
              <StoreBadge store="appStore" />
            </div>
          </div>

          {footerNav.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
                {column.title}
              </p>
              <ul className="mt-5 space-y-3.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/5 pt-7 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>{site.copyright}</p>
          <p>esporta.site</p>
        </div>
      </Container>
    </footer>
  );
}
