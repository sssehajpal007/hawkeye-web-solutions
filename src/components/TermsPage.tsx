import { LegalPageLayout, LegalSection } from '@/components/LegalPageLayout';
import { siteConfig } from '@/config/siteConfig';
import { navigateTo, ROUTES } from '@/lib/navigation';

export function TermsPage() {
  const lastUpdated = siteConfig.legal.lastUpdated.trim() || '[Insert Date]';
  const jurisdiction =
    siteConfig.legal.jurisdictionCity.trim() || '[Insert City, India]';
  const websiteUrl = siteConfig.legal.websiteUrl.trim();

  return (
    <LegalPageLayout
      title="Terms & Conditions"
      lastUpdated={lastUpdated}
      intro="Welcome to Hawkeye Web Solutions. By accessing our website or submitting an enquiry through our contact form, you agree to the following Terms & Conditions. Please read them carefully."
      icon="terms"
    >
      <LegalSection heading="1. About Us">
        <p>
          Hawkeye Web Solutions provides digital services, including website
          design and development, AI-powered solutions, website optimisation,
          search engine optimisation, digital experiences, and social media
          content creation.
        </p>
        <p>
          In these terms, &ldquo;we&rdquo;, &ldquo;us&rdquo; and
          &ldquo;our&rdquo; refer to Hawkeye Web Solutions. &ldquo;You&rdquo;
          and &ldquo;your&rdquo; refer to visitors and prospective customers.
        </p>
      </LegalSection>

      <LegalSection heading="2. Use of This Website">
        <p>
          You agree to use this website for lawful purposes only. You must not:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-slate-300 marker:text-cyan-400">
          <li>
            Use this website in a way that violates applicable laws or
            regulations.
          </li>
          <li>
            Attempt to gain unauthorised access to the website, its systems or
            data.
          </li>
          <li>
            Submit false, misleading, abusive or unlawful information through
            our forms.
          </li>
          <li>
            Interfere with the website&apos;s security, functionality or
            availability.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="3. Enquiries and Service Requests">
        <p>
          Submitting an enquiry through our website does not create a client
          relationship, service agreement or guarantee that we will provide the
          requested services.
        </p>
        <p>
          Any project scope, deliverables, pricing, timelines, payment terms and
          revisions will be agreed upon separately before work begins.
        </p>
        <p>
          We reserve the right to decline an enquiry or project at our
          discretion.
        </p>
      </LegalSection>

      <LegalSection heading="4. Pricing and Payments">
        <p>
          Prices displayed or discussed during an initial enquiry are indicative
          unless confirmed in a formal proposal or written agreement.
        </p>
        <p>
          Payment schedules, deposits, additional charges, maintenance fees and
          other commercial terms will be communicated and agreed upon before the
          commencement of a project.
        </p>
      </LegalSection>

      <LegalSection heading="5. Intellectual Property">
        <p>Unless otherwise agreed in writing:</p>
        <ul className="list-disc space-y-2 pl-5 text-slate-300 marker:text-cyan-400">
          <li>
            The content, branding, graphics, designs, text and other materials
            on this website belong to Hawkeye Web Solutions or their respective
            owners.
          </li>
          <li>
            You may not reproduce, distribute, modify or commercially exploit
            our website content without prior written permission.
          </li>
          <li>
            Ownership and usage rights for client-specific deliverables will be
            defined in the relevant project agreement.
          </li>
        </ul>
        <p>
          You are responsible for ensuring that materials supplied to us for a
          project may lawfully be used.
        </p>
      </LegalSection>

      <LegalSection heading="6. Project Timelines and Client Responsibilities">
        <p>
          Project timelines depend on the agreed scope, timely communication,
          approvals and the availability of required materials from the client.
        </p>
        <p>
          Delays in receiving content, images, credentials, feedback or
          approvals may affect delivery timelines.
        </p>
        <p>
          Any changes beyond the agreed project scope may require additional
          charges and revised timelines.
        </p>
      </LegalSection>

      <LegalSection heading="7. Third-Party Services">
        <p>
          Our services may involve third-party platforms, hosting providers,
          domain registrars, software, APIs and integrations.
        </p>
        <p>
          We are not responsible for interruptions, policy changes, pricing
          changes or failures caused by third-party services outside our
          reasonable control.
        </p>
        <p>
          Such services may also be subject to their own terms and privacy
          policies.
        </p>
      </LegalSection>

      <LegalSection heading="8. Website Availability and Disclaimer">
        <p>
          We make reasonable efforts to keep this website accessible and its
          information accurate. However, we do not guarantee uninterrupted
          availability or that all website content will always be complete,
          current or error-free.
        </p>
        <p>
          Information on this website is provided for general informational
          purposes and does not constitute a binding service offer.
        </p>
      </LegalSection>

      <LegalSection heading="9. Limitation of Liability">
        <p>
          To the extent permitted by applicable law, Hawkeye Web Solutions shall
          not be liable for indirect, incidental, special or consequential losses
          arising from the use of this website or reliance on its general
          information.
        </p>
        <p>
          Nothing in these terms excludes liability that cannot legally be
          excluded under applicable law.
        </p>
      </LegalSection>

      <LegalSection heading="10. Privacy">
        <p>
          Any personal information submitted through this website will be
          handled in accordance with our{' '}
          <a
            href={ROUTES.privacy}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(ROUTES.privacy);
            }}
            className="text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 transition-colors hover:text-cyan-200"
          >
            Privacy Policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="11. Changes to These Terms">
        <p>
          We may update these Terms &amp; Conditions from time to time. Updated
          versions will be published on this page with a revised &ldquo;Last
          Updated&rdquo; date.
        </p>
      </LegalSection>

      <LegalSection heading="12. Governing Law">
        <p>
          These Terms &amp; Conditions shall be governed by the laws of India,
          subject to applicable mandatory laws and regulations.
        </p>
        <p>
          Any disputes shall be subject to the jurisdiction of the competent
          courts in {jurisdiction}, to the extent legally permissible.
        </p>
      </LegalSection>

      <LegalSection heading="13. Contact Us">
        <p>For questions regarding these Terms &amp; Conditions, contact:</p>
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
