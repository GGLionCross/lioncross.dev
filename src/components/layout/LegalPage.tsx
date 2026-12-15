import type { ReactNode } from "react";
import { CONTACT_EMAIL, EFFECTIVE_DATE } from "@/utils/legal";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-gray-950 px-4 sm:px-6 pt-32 pb-24">
      <article className="max-w-2xl mx-auto text-gray-300 leading-relaxed">
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">{title}</h1>
        <p className="mt-4 text-gray-400">Effective {EFFECTIVE_DATE}</p>
        {children}
      </article>
    </main>
  );
}

export function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="mt-12 scroll-mt-24 space-y-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_strong]:text-white"
    >
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

export function ContactEmail() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="text-pink-300 underline underline-offset-4 hover:text-pink-200">
      {CONTACT_EMAIL}
    </a>
  );
}
