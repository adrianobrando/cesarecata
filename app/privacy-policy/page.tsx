import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy e Cookie Policy",
  description: "Informazioni sulla privacy e sui cookie del sito.",
  path: "/privacy-policy",
  noindex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <main className="site-container py-12 sm:py-16">
      <h1 className="font-display text-4xl font-normal text-dark-blue sm:text-5xl">
        Privacy e Cookie Policy
      </h1>
      <div className="mt-8 max-w-[68ch] space-y-5 text-lg leading-relaxed text-slate-700">
        <p>
          Questa pagina è un segnaposto e sarà aggiornata con l&apos;informativa
          definitiva sul trattamento dei dati personali e sull&apos;uso dei cookie.
        </p>
        <p>
          Il testo definitivo dovrà descrivere i trattamenti effettuati dal sito,
          i diritti degli interessati e le modalità per esercitarli.
        </p>
      </div>
    </main>
  );
}
