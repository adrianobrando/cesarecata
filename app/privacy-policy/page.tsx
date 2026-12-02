import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Informazioni sul trattamento dei dati personali del sito.",
  path: "/privacy-policy",
  noindex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <main className="site-container py-12 sm:py-16">
      <h1 className="font-display text-4xl font-normal text-dark-blue sm:text-5xl">
        Privacy Policy
      </h1>
      <div className="mt-8 max-w-[68ch] space-y-5 text-lg leading-relaxed text-slate-700">
        <p>
          Consulta l&apos;informativa sul trattamento dei dati personali su{" "}
          <a
            href="https://www.iubenda.com/privacy-policy/60545071"
            className="text-primary-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            Iubenda
          </a>.
        </p>
        <p>
          Per informazioni sui cookie, consulta la{" "}
          <a
            href="https://www.iubenda.com/privacy-policy/60545071/cookie-policy"
            className="text-primary-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            Cookie Policy
          </a>.
        </p>
      </div>
    </main>
  );
}
