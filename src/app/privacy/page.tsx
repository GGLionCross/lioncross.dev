import type { Metadata } from "next";
import { ContactEmail, LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | LionCrossDev",
  description: "What data LionCrossDev handles, why, who receives it, and how to have it deleted.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p className="mt-8">
        LionCrossDev builds automations for businesses. This policy covers our website, lioncross.dev,
        and our Meta (Facebook) app. The app sends a client&apos;s advertising data to the client&apos;s
        own Monday.com account, through automation software (n8n) on the client&apos;s own server.
      </p>

      <LegalSection id="meta-app" title="Data from our Meta app">
        <p>When the app is connected to a client&apos;s Page or ad account, it processes:</p>
        <ul>
          <li><strong>Lead form answers.</strong> What a person submits on the client&apos;s Facebook or Instagram lead ad, such as name, email, phone number and answers to the client&apos;s questions, with the time it was sent.</li>
          <li><strong>Campaign details.</strong> Names, IDs, settings and results of the client&apos;s campaigns, ad sets, ads and forms.</li>
          <li><strong>Connection details.</strong> The name and ID of the person who authorizes the app, the Pages and ad accounts they allow, and the access token Meta issues.</li>
        </ul>
        <p>
          This data is used only to deliver leads and campaign details to the client. Our team accesses
          it only to set up the connection, keep it working, and fix problems. The client decides how to use its leads, and its own privacy policy
          applies to that use.
        </p>
        <p>We do not sell this data, use it for our own advertising, or combine it with data from other clients.</p>
      </LegalSection>

      <LegalSection id="website" title="Data from our website">
        <ul>
          <li><strong>Email address.</strong> If you submit the form on our home page, we receive your email address through Google Forms and use it to reply to you about our services.</li>
          <li><strong>Technical data.</strong> The services that deliver our pages, video and video player receive your IP address and browser details. The video player may save settings, such as volume, in your browser.</li>
        </ul>
        <p>We do not run analytics or advertising trackers on this website.</p>
      </LegalSection>

      <LegalSection id="sharing" title="Who receives data">
        <ul>
          <li><strong>The client</strong> whose ad or account the data came from, on its own server and in its Monday.com account.</li>
          <li><strong>The client&apos;s providers:</strong> the company that hosts its server, and Monday.com.</li>
          <li><strong>LionCrossDev,</strong> when we set up or support the connection.</li>
          <li><strong>Website providers:</strong> GitHub for hosting, Google for the form and video, and Plyr for video player files.</li>
          <li><strong>Authorities,</strong> when the law requires it.</li>
        </ul>
      </LegalSection>

      <LegalSection id="retention" title="How long we keep data">
        <ul>
          <li><strong>Leads and campaign details</strong> pass through the client&apos;s server. Its run logs may hold a copy for a limited time, to help fix problems. We do not keep a separate copy on our own systems.</li>
          <li><strong>Connection details</strong> are stored on the client&apos;s server until the client disconnects the app or stops using the service.</li>
          <li><strong>Website email addresses</strong> are kept until you ask us to delete them or we no longer need them to reply.</li>
        </ul>
        <p>Records on a client&apos;s server and in its Monday.com account are controlled by that client.</p>
      </LegalSection>

      <LegalSection id="data-deletion" title="How to have your data deleted">
        <ol>
          <li>Email <ContactEmail /> with the subject &ldquo;Data deletion request&rdquo;.</li>
          <li>Include the email address or phone number you submitted and, if you know it, the business whose ad you answered.</li>
          <li>We may ask you to confirm your identity. We will delete the data we hold within 30 days and tell you when it is done, unless the law requires us to keep it.</li>
        </ol>
        <p>If you answered a client&apos;s ad, that client holds your data. We will pass your request to the client and help delete any copies the app left on its server.</p>
        <p>
          If you authorized the app, you can also remove it in your Facebook settings under Business
          Integrations or Apps and Websites. That stops new access. Email us to delete data already received.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Your choices and rights">
        <p>
          You can ask us for a copy of your data, or to correct or delete it. Depending on where you live,
          you may have other rights under local law. Email <ContactEmail /> to use any of them.
        </p>
      </LegalSection>

      <LegalSection id="security" title="Security">
        <p>
          We limit access to the data to what is needed to run the service. No system is completely
          secure, so we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes and contact">
        <p>
          If this policy changes, we will post the new version here and update the date at the top.
          Questions: <ContactEmail />.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
