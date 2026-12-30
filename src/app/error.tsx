"use client";

import { Button, ButtonLink, Container } from "@/components/ui/primitives";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="label-mono text-mint-deep">Something went wrong</p>
      <h1 className="display mt-4 text-5xl">This page didn&apos;t load properly.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        It&apos;s a problem on our side. Try again, or head back to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={reset}>Try again</Button>
        <ButtonLink href="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </Container>
  );
}
