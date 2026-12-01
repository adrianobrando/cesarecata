import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inserimento spettacoli",
  robots: { index: false, follow: false },
};

export default function InserimentoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
