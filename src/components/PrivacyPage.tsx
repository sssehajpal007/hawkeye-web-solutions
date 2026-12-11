import { LegalPageLayout, LegalSection } from '@/components/LegalPageLayout';
import { siteConfig } from '@/config/siteConfig';

export function PrivacyPage() {
  const lastUpdated = siteConfig.legal.lastUpdated.trim() || '[Insert Date]';
  const websiteUrl = siteConfig.legal.websiteUrl.trim();

  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated={lastUpdated}
      intro="At Hawkeye Web Solutions, we respect your privacy and are committed to handling your personal information responsibly. This Privacy Policy explains what information we collect, how we use it, and the choices available to you when you visit our website or contact us."
      icon="privacy"
    >
      <LegalSection heading="1. Information We Collect">
        <p>When you submit an enquiry through our website, we may collect:</p>
        <ul className="list-disc space-y-2 pl-5 text-slate-300 marker:text-cyan-400">
          <li>Your name.</li>
          <li>Email address.</li>
          <li>Phone number or WhatsApp number, if provided.</li>
          <li>Your business name.</li>
          <li>Details about your enquiry or project requirements.</li>
          <li>
            Any other information you voluntarily provide through the contact
            form.
          </li>
        </ul>
        <p>
          We may also collect certain technical information when you visit our
          website, such as browser type, device information, IP address and
          website usage data, depending on the analytics and technical services
          we use.
        </p>
      </LegalSection>

      <LegalSection heading="2. How We Use Your Information">
        <p>We may use the information collected to:</p>
        <ul className="list-disc space-y-2 pl-5 text-slate-300 marker:text-cyan-400">
          <li>Respond to enquiries and requests.</li>
          <li>Contact you regarding potential projects and services.</li>
          <li>Understand your business requirements.</li>
          <li>Prepare proposals, estimates and project recommendations.</li>
          <li>Improve our website, services and user experience.</li>
          <li>Maintain website security and prevent misuse.</li>
          <li>Meet applicable legal and regulatory obligations.</li>
        </ul>
        <p>
          We will not use your enquiry details for unrelated purposes without an
          appropriate legal basis.
        </p>
      </LegalSection>

      <LegalSection heading="3. Sharing of Information">
        <p>We do not sell your personal information.</p>
        <p>
          We may share relevant information with service providers that help us
          operate our website, communicate with you, manage enquiries or deliver
          our services.
        </p>
        <p>
          Information may also be disclosed where required by law, regulation,
          court order or to protect our legitimate rights and security.
        </p>
        <p>
          We do not authorise service providers to use your information for
          purposes unrelated to the services they provide to us.
        </p>
      </LegalSection>

      <LegalSection heading="4. Data Storage and Security">
        <p>
          We take reasonable technical and organisational measures to protect the
          information submitted through our website against unauthorised access,
          misuse, loss or disclosure.
        </p>
        <p>
          However, no method of electronic transmission or storage is completely
          secure. We cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection heading="5. Data Retention">
        <p>
          We retain enquiry information for as long as reasonably necessary to
          respond to requests, manage potential or existing business
          relationships, maintain relevant records and meet legal obligations.
        </p>
        <p>
          When information is no longer required, we will take reasonable steps
          to delete or anonymise it, subject to applicable legal requirements.
        </p>
      </LegalSection>

      <LegalSection heading="6. Cookies and Analytics">
        <p>
          Our website may use cookies or similar technologies to support
          essential website functionality, understand website usage and improve
          performance.
        </p>
        <p>
          The specific cookies and analytics services used will depend on the
          technologies implemented on the website.
        </p>
        <p>
          Where required by applicable law, we will request consent before using
          non-essential cookies or tracking technologies.
        </p>
      </LegalSection>

      <LegalSection heading="7. Your Privacy Rights">
        <p>
          Depending on your location and applicable law, you may have rights
          to:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-slate-300 marker:text-cyan-400">
          <li>Request access to personal information we hold about you.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of your personal information.</li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>Object to or restrict certain processing activities.</li>
          <li>
            Raise a complaint with the relevant data protection authority.
          </li>
        </ul>
        <p>
          To exercise applicable rights, contact us using the details below.
        </p>
      </LegalSection>

      <LegalSection heading="8. Third-Party Websites and Services">
        <p>
          Our website may contain links to third-party websites or services.
          These external websites operate independently and have their own
          privacy practices.
        </p>
        <p>
          We are not responsible for the privacy policies or practices of
          third-party websites. We encourage you to review their policies before
          sharing personal information.
        </p>
      </LegalSection>

      <LegalSection heading="9. Children&apos;s Privacy">
        <p>
          Our website enquiry form is intended for individuals aged 18 years or
          older.
        </p>
        <p>
          We do not knowingly solicit personal information from individuals under
          the age of 18 through the enquiry form. If we become aware that such
          information has been submitted, we will take reasonable steps to
          address it.
        </p>
      </LegalSection>

      <LegalSection heading="10. International Data Transfers">
        <p>
          Depending on the services and infrastructure used to operate our
          website, your information may be processed or stored in countries
          other than your own.
        </p>
        <p>
          Where applicable, we will take reasonable steps to ensure that such
          transfers are handled in accordance with relevant data protection
          requirements.
        </p>
      </LegalSection>

      <LegalSection heading="11. Changes to This Privacy Policy">
        <p>
          We may update this Privacy Policy from time to time to reflect changes
          in our practices, technologies or legal requirements.
        </p>
        <p>
          Any updates will be published on this page with a revised &ldquo;Last
          Updated&rdquo; date.
        </p>
      </LegalSection>

      <LegalSection heading="12. Contact Us">
        <p>
          For questions, requests or concerns regarding this Privacy Policy,
          contact:
        </p>
        <div className="space-y-1 text-slate-200">
          <p className="font-semibold text-white">{siteConfig.agency.name}</p>
          <p>
            Email:{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition-colors hover:text-cyan-200"
            >
              {siteConfig.contact.email}
            </a>
          </p>
          <p>
            Website:{' '}
            {websiteUrl ? (
              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition-colors hover:text-cyan-200"
              >
                {websiteUrl}
              </a>
            ) : (
              '[Insert Website URL]'
            )}
          </p>
        </div>
      </LegalSection>
    </LegalPageLayout>
  );
}
