import type { JSX } from 'react';
import {
  PageContainer,
  PageContent,
  PageHeader,
  SectionTitle,
  Paragraph,
  ContactLink,
  LastUpdated,
} from './styles';

/**
 * PrivacyPolicy component renders the privacy policy page for Toastbyte Studios.
 *
 * Covers this website in full and summarises the ColdBoot app, whose full
 * policy is its own page (Components/ColdBootLegal/ColdBootPrivacy, at
 * /coldboot/privacy). Keep the app summary below consistent with that page;
 * it is the one the app and its store listing link to.
 *
 * MAINTENANCE: every factual claim here was written against what the site and
 * worker actually do. If you change any of the following, re-read this file
 * and update it in the same PR:
 *
 *   worker/src/index.ts            what the signup endpoint stores and sends
 *   worker/schema.sql              the columns described under "Email signups"
 *   src/lib/analytics-events.ts    which events are sent to GA4
 *   src/lib/analytics-client.ts    how events reach GA4
 *   index.html                     third-party scripts loaded on the page
 *
 * The Zaraz cookie names and lifetimes below come from the Cloudflare
 * dashboard's Zaraz > Google Analytics 4 > Cookies panel, not from this repo.
 * Re-check them there if the tool configuration changes.
 *
 * A privacy policy that has drifted from the code is worse than no policy.
 *
 * @component
 * @returns {JSX.Element} The rendered privacy policy page.
 */
const PrivacyPolicy: React.FC = (): JSX.Element => {
  return (
    <PageContainer>
      <PageContent>
        <PageHeader>
          <h1>Privacy Policy</h1>
        </PageHeader>
        <LastUpdated>Last updated: December 2026</LastUpdated>

        <Paragraph>
          Toastbyte Studios (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
          operates the ColdBoot mobile application (the &quot;App&quot;) and
          this website at toastbyte.studio (the &quot;Site&quot;). This Privacy
          Policy explains what information we collect, how we use it, and your
          rights regarding that information.
        </Paragraph>
        <Paragraph>
          The App and the Site behave very differently, so they are described
          separately below. In short: the App is offline-first and keeps your
          data on your devices, while the Site uses analytics and stores an
          email address if you choose to give us one.
        </Paragraph>

        <SectionTitle>1. The ColdBoot App</SectionTitle>
        <Paragraph>
          ColdBoot has no accounts or ads, and contains no analytics,
          crash-reporting or tracking code. What you create in it stays on your
          devices, including any health details you add to its Medical ID. If
          you pair an iPhone or iPad with Nearby Sync, ColdBoot sends that data
          straight to the device you paired with, over Wi-Fi and without the
          internet, never to us or any other server. We do not collect or sell
          your personal data. Apple and Google may pass us crash reports and
          usage statistics if you have chosen to share analytics with
          developers. When we invite someone to test a beta through TestFlight,
          Apple shares the name and email address they were invited with, and
          any feedback they choose to send.
        </Paragraph>
        <Paragraph>
          A few features use free public services when you use them, and send
          only what they need: OpenFreeMap receives the map areas you view or
          download; OpenStreetMap Nominatim receives a map&apos;s centre once,
          when you start downloading it, to suggest a name; Open Food Facts
          receives a barcode you scan that ColdBoot doesn&apos;t recognise; and
          our server, coldboot.app, receives only the 10-by-10-degree area you
          are in for the Seasonal Outlook, and keeps no record of it.
        </Paragraph>
        <Paragraph>
          The full ColdBoot policy, including every permission the app asks for,
          is the{' '}
          <ContactLink href="/coldboot/privacy">
            ColdBoot Privacy Policy
          </ContactLink>
          .
        </Paragraph>

        <SectionTitle>2. This Website</SectionTitle>
        <Paragraph>
          <strong>Analytics.</strong> We use Google Analytics 4 to understand
          how the Site is used — which pages are read, whether an email signup
          succeeded, and which links are followed. Analytics is loaded through
          Cloudflare Zaraz, which serves the analytics script from
          toastbyte.studio rather than from a third-party domain.
        </Paragraph>
        <Paragraph>
          We do not send your email address, or anything else that identifies
          you personally, to Google Analytics. Events carry only non-identifying
          details: which page was viewed, which product a link pointed at, and
          whether a signup succeeded, was a duplicate, or failed — and for
          failures, the reason, such as an invalid address. The address itself
          is never included, in any form.
        </Paragraph>
        <Paragraph>
          <strong>Analytics cookies.</strong> Zaraz sets two first-party cookies
          on toastbyte.studio for Google Analytics:
        </Paragraph>
        <Paragraph>
          • <strong>cfz_google-analytics_v4</strong> — the identifier and
          engagement state Zaraz maintains for Google Analytics. Kept for up to
          one year.
          <br />• <strong>cfzs_google-analytics_v4</strong> — state for your
          current visit, such as a pageview count. Deleted when you close your
          browser.
        </Paragraph>
        <Paragraph>
          Both are set for toastbyte.studio alone and do not follow you to other
          sites. We also use Cloudflare Web Analytics, which counts page loads,
          sets no cookies, and uses no client-side state.
        </Paragraph>
        <Paragraph>
          <strong>Email signups.</strong> If you enter your email address to be
          notified about a product, we store that address in a database hosted
          by Cloudflare. We store the address and the time you submitted it, and
          nothing else. We use it only to contact you about the product you
          signed up for. We do not sell it, share it, or add it to any other
          list.
        </Paragraph>
        <Paragraph>
          The signup form is protected by Cloudflare Turnstile, which checks
          that a request comes from a person rather than an automated script.
          Turnstile receives your IP address in order to do that check.
        </Paragraph>
        <Paragraph>
          <strong>Hosting and security logs.</strong> Like any website, the Site
          is delivered by a host — in our case Cloudflare — which processes the
          IP address and request metadata of every request in order to serve the
          Site and to detect and block abuse. This happens for every visitor and
          is separate from the analytics described above.
        </Paragraph>

        <SectionTitle>3. How We Use Your Information</SectionTitle>
        <Paragraph>We use the information described above solely to:</Paragraph>
        <Paragraph>
          • Provide and improve the functionality of ColdBoot and the Site
          <br />
          • Understand which parts of the Site are useful
          <br />
          • Contact you about a product you asked to hear about
          <br />• Respond to your support requests
        </Paragraph>
        <Paragraph>
          We do not use your data for advertising or profiling, and Google
          Analytics is configured to request non-personalized ads handling.
        </Paragraph>

        <SectionTitle>4. Data Sharing with Third Parties</SectionTitle>
        <Paragraph>
          We do not sell, trade, or rent your personal information to third
          parties.
        </Paragraph>
        <Paragraph>
          <strong>For the App:</strong> the services listed in section 1, each
          under its own privacy policy, and Apple and Google, which distribute
          the App. The{' '}
          <ContactLink href="/coldboot/privacy">
            ColdBoot Privacy Policy
          </ContactLink>{' '}
          has the details.
        </Paragraph>
        <Paragraph>
          <strong>For the Site:</strong> Cloudflare provides our hosting, our
          database, Turnstile, Web Analytics, and Zaraz. Google receives the
          analytics events described in section 2. Google explains how it uses
          data from sites that use its services at{' '}
          <ContactLink
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            policies.google.com/technologies/partner-sites
          </ContactLink>
          .
        </Paragraph>

        <SectionTitle>5. Data Retention</SectionTitle>
        <Paragraph>
          <strong>App data:</strong> because ColdBoot is designed to work
          offline and store data locally on your devices, we do not retain App
          data on our servers. Uninstalling ColdBoot removes its data from that
          device; a device you synced with keeps its own copy.
        </Paragraph>
        <Paragraph>
          <strong>Email addresses:</strong> we keep a signup address until you
          ask us to remove it, or until the product you signed up for has
          launched and we no longer need it.
        </Paragraph>
        <Paragraph>
          <strong>Analytics data:</strong> Google retains the analytics data for
          our property according to the retention settings on that property, and
          Cloudflare retains its own logs according to its policies. Neither is
          linked to your email address or to any account.
        </Paragraph>

        <SectionTitle>6. Your Rights and Data Deletion</SectionTitle>
        <Paragraph>
          There is no account to delete. ColdBoot data resides on your devices
          and can be removed by uninstalling the App from each of them.
        </Paragraph>
        <Paragraph>
          If you gave us an email address, you can ask us to delete it at any
          time and we will remove it from our database. You can also ask what we
          hold, ask us to correct it, or object to our processing it. Email{' '}
          <ContactLink href="mailto:info@toastbyte.studio">
            info@toastbyte.studio
          </ContactLink>{' '}
          and we will action it.
        </Paragraph>
        <Paragraph>
          One honest limitation: analytics data is not linked to your email
          address or to any account, so we cannot look up which analytics events
          were yours. Deleting the cookies listed in section 2 from your browser
          resets the identifier Google Analytics uses for you.
        </Paragraph>

        <SectionTitle>7. Children&apos;s Privacy</SectionTitle>
        <Paragraph>
          Neither ColdBoot nor this Site is directed at children under the age
          of 13. We do not knowingly collect personal information from children.
          If you are a parent or guardian and believe your child has provided us
          with personal information, please contact us and we will promptly
          delete it.
        </Paragraph>

        <SectionTitle>8. Changes to This Policy</SectionTitle>
        <Paragraph>
          We may update this Privacy Policy from time to time. Changes will be
          posted on this page with an updated &quot;Last updated&quot; date.
          Continued use of ColdBoot or the Site after changes are posted
          constitutes your acceptance of the revised policy.
        </Paragraph>

        <SectionTitle>9. Contact Us</SectionTitle>
        <Paragraph>
          If you have any questions about this Privacy Policy, please contact us
          at{' '}
          <ContactLink href="mailto:info@toastbyte.studio">
            info@toastbyte.studio
          </ContactLink>
          .
        </Paragraph>
      </PageContent>
    </PageContainer>
  );
};

export default PrivacyPolicy;
