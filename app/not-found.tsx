import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh items-center overflow-hidden py-32">
      <Container>
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <p className="text-[clamp(4.5rem,14vw,9rem)] font-bold leading-none tracking-tight text-accent">
            404
          </p>
          <h1 className="mt-4 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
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
