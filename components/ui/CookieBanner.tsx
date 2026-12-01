"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "./Button";

type Consent = "accepted" | "rejected";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const consent = localStorage.getItem("cookie-consent");
      setVisible(consent !== "accepted" && consent !== "rejected");
    } catch (error) {
      console.error("Impossibile leggere la scelta sui cookie:", error);
      setVisible(true);
    }
  }, []);

  function saveConsent(consent: Consent) {
    try {
      localStorage.setItem("cookie-consent", consent);
      setVisible(false);
    } catch (error) {
      console.error("Impossibile salvare la scelta sui cookie:", error);
      setError("Non è stato possibile salvare la scelta. Controlla le impostazioni del browser e riprova.");
    }
  }

  if (!visible) return null;

  return (
    <section
      aria-label="Preferenze cookie"
      className="fixed bottom-0 left-0 right-0 z-50 max-h-[100dvh] overflow-y-auto border-t border-light-blue bg-white p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] sm:p-6"
    >
      <div className="site-container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl font-sans text-base text-slate-700">
          <p>
            Puoi scegliere se accettare o rifiutare i cookie. Per maggiori informazioni,
            consulta la{" "}
            <Link
              href="/privacy-policy"
              className="text-primary-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
            >
              Privacy e Cookie Policy
            </Link>.
          </p>
          {error && <p role="alert" className="mt-2 text-red-700">{error}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={() => saveConsent("accepted")}>
            Accetta tutti
          </Button>
          <Button variant="secondary" onClick={() => saveConsent("rejected")}>
            Rifiuta
          </Button>
        </div>
      </div>
    </section>
  );
}
