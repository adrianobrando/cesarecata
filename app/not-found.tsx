import Button from "@/components/ui/Button";
import Hero from "@/components/ui/Hero";

export default function NotFound() {
  return (
    <main>
      <Hero title="Pagina non trovata" subtitle="La pagina che cerchi non esiste o è stata spostata." />
      <div className="site-container flex flex-wrap gap-4 py-12 sm:py-16">
        <Button href="/">Home</Button>
        <Button href="/calendario" variant="secondary">Calendario spettacoli</Button>
        <Button href="/cerca" variant="secondary">Cerca</Button>
      </div>
    </main>
  );
}
