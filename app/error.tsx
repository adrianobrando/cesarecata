"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";
import Button from "@/components/ui/Button";
import Hero from "@/components/ui/Hero";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <main>
      <Hero title="Si è verificato un errore" subtitle="Non è stato possibile caricare la pagina. Riprova più tardi." />
      <div className="site-container flex flex-wrap gap-4 py-12 sm:py-16">
        <Button onClick={retry}>Riprova</Button>
        <Button href="/" variant="secondary">Home</Button>
      </div>
    </main>
  );
}
