import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh items-center overflow-hidden py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="glow-accent absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </div>

      <Container>
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <p className="text-[clamp(4.5rem,14vw,9rem)] font-bold leading-none tracking-tight text-accent">
            404
          </p>
          <h1 className="mt-4 text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            This play didn&rsquo;t connect.
          </h1>
          <p className="mt-4 text-ink-muted">
            The page you are looking for doesn&rsquo;t exist or has moved.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/features" variant="secondary">
              Explore features
            </ButtonLink>
          </div>
        </div>
      </Container>
    </main>
  );
}
