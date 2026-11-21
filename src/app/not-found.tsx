import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Em } from "@/components/ui/section";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70dvh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
        This page took a <Em>wrong</Em> turn.
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <ButtonLink href="/" className="mt-10">
        <ArrowLeft /> Back home
      </ButtonLink>
    </section>
  );
}
