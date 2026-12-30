import { ButtonLink, Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="label-mono text-mint-deep">Page not found</p>
      <h1 className="display mt-4 text-5xl">We couldn&apos;t find that page.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">The link may be out of date, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/platform" variant="secondary">
          Explore the platform
        </ButtonLink>
      </div>
    </Container>
  );
}
