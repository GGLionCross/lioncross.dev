import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail, LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | LionCrossDev",
  description: "The terms for using the LionCrossDev website and Meta app.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service">
      <p className="mt-8">
        These terms apply to lioncross.dev and to the LionCrossDev Meta app, which sends a client&apos;s
        advertising data to the client&apos;s own work-management account. By using either one, you agree to
        these terms. If you have a signed agreement with us, that agreement wins where the two differ.
      </p>
      <LegalSection id="use" title="Using the app">
        <ul>
          <li>Connect only Pages, ad accounts and other accounts you are authorized to use.</li>
          <li>Collect and use leads lawfully, including giving any privacy notice and getting any consent the law requires.</li>
          <li>Follow the terms of the services you connect, including Meta and Monday.com.</li>
          <li>Do not misuse the app, disrupt it, or try to reach data that is not yours.</li>
        </ul>
      </LegalSection>
      <LegalSection id="data" title="Your data">
        <p>
          Your data stays yours. You allow us to process it to provide the service, as described in our{" "}
          <Link href="/privacy" className="text-pink-300 underline underline-offset-4 hover:text-pink-200">privacy policy</Link>.
        </p>
      </LegalSection>
      <LegalSection id="availability" title="Availability">
        <p>
          The app depends on services we do not control, so it may be delayed, interrupted or changed.
          It is provided &ldquo;as is&rdquo;, without warranties, to the extent the law allows.
        </p>
      </LegalSection>
      <LegalSection id="liability" title="Liability">
        <p>
          To the extent the law allows, LionCrossDev is not liable for indirect or consequential losses,
          including lost profits, leads or data, that result from using the website or app.
        </p>
      </LegalSection>
      <LegalSection id="ending" title="Ending use">
        <p>
          You can disconnect the app at any time. We may suspend access if these terms are broken or if
          a connected service requires it.
        </p>
      </LegalSection>
      <LegalSection id="contact" title="Changes and contact">
        <p>
          If these terms change, we will post the new version here and update the date at the top.
          Questions: <ContactEmail />.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
