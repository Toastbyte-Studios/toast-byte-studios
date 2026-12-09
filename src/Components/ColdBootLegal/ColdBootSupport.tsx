import type { JSX } from 'react';
import {
  PageContainer,
  PageContent,
  PageHeader,
  SectionTitle,
  Paragraph,
  ContactLink,
} from './styles';

/** The address the ColdBoot listing and this page send people to. */
const SUPPORT_EMAIL = 'support@toastbyte.studio';

/**
 * The ColdBoot app's support page, served at /coldboot/support. The App Store
 * and Play listings use it as their Support URL, so the path must not change.
 *
 * Apple requires a support URL to give people a working way to reach the
 * developer, so the contact section has to stay at the top of the page.
 *
 * MAINTENANCE: the answers below name screens and buttons in the app
 * (Settings > Backup & Restore, Save Backup, Restore from Backup, ColdBoot
 * Pro, Restore Purchases). If those labels change in ColdBoot, change them
 * here in the same release.
 *
 * @component
 * @returns {JSX.Element} The rendered ColdBoot support page.
 */
const ColdBootSupport: React.FC = (): JSX.Element => {
  return (
    <PageContainer>
      <PageContent>
        <PageHeader>
          <h1>ColdBoot Support</h1>
        </PageHeader>

        <SectionTitle>Contact us</SectionTitle>
        <Paragraph>
          Email{' '}
          <ContactLink
            href={`mailto:${SUPPORT_EMAIL}?subject=ColdBoot%20support`}
          >
            {SUPPORT_EMAIL}
          </ContactLink>
          . You will normally hear back within two business days.
        </Paragraph>
        <Paragraph>
          It helps to include your phone model, its iOS or Android version, the
          ColdBoot version (shown in Settings), what you were doing when the
          problem happened, and a screenshot if you have one. Feature requests
          are welcome too.
        </Paragraph>

        <SectionTitle>Does ColdBoot work without a signal?</SectionTitle>
        <Paragraph>
          Yes. Nearly every tool works with no signal and no account. The map
          needs a connection to show new areas, so download the areas you need
          before you go: open the map, choose the area, and download it while
          you still have Wi-Fi or data. GPS, compass, waypoints and trail
          recording work offline once the area is saved.
        </Paragraph>
        <Paragraph>
          A few features go online when you use them, such as the Seasonal
          Outlook and looking up an unknown barcode. The{' '}
          <ContactLink href="/coldboot/privacy">privacy policy</ContactLink>{' '}
          lists each one and exactly what it sends.
        </Paragraph>

        <SectionTitle>
          How do I back up my data or move to a new phone?
        </SectionTitle>
        <Paragraph>
          Your notes, plans, trails and other data are stored only on your
          phone, so we cannot recover them for you. Make a backup in{' '}
          <strong>Settings &gt; Backup &amp; Restore</strong>: tap{' '}
          <strong>Save Backup</strong> and save the file to iCloud Drive, Google
          Drive or another place you will still have if you lose the phone.
        </Paragraph>
        <Paragraph>
          To restore, open the backup file on the new phone and choose ColdBoot,
          or tap <strong>Restore from Backup</strong> in the same section.
          Backups include photos and voice recordings stored by ColdBoot, but
          not downloaded maps, which you can download again. A backup is not
          password-protected, so keep it somewhere only you can open.
        </Paragraph>

        <SectionTitle>What is ColdBoot Pro?</SectionTitle>
        <Paragraph>
          ColdBoot is free to download, and everything you would reach for in an
          emergency, including all reference content, stays free. ColdBoot Pro
          is a one-time purchase, not a subscription, that unlocks planning
          tools and higher limits such as more offline map areas. It works
          offline, never expires and can be shared on iOS through Family
          Sharing.
        </Paragraph>

        <SectionTitle>How do I restore my Pro purchase?</SectionTitle>
        <Paragraph>
          On a new phone, or after reinstalling, open{' '}
          <strong>Settings &gt; ColdBoot Pro</strong> and tap{' '}
          <strong>Restore Purchases</strong>. Sign in with the same Apple ID or
          Google account you bought it with. On iOS, if you are in a Family
          Sharing group with the buyer, Restore Purchases unlocks it for you
          too.
        </Paragraph>
        <Paragraph>
          If Restore Purchases does not unlock Pro, email us with the date of
          the purchase and we will help.
        </Paragraph>

        <SectionTitle>How do I get a refund?</SectionTitle>
        <Paragraph>
          Purchases are handled by Apple and Google, so refunds are requested
          from them: on iPhone at{' '}
          <ContactLink
            href="https://reportaproblem.apple.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            reportaproblem.apple.com
          </ContactLink>
          , and on Android from your order history in Google Play. Your data is
          never deleted if Pro is refunded.
        </Paragraph>

        <SectionTitle>Privacy and terms</SectionTitle>
        <Paragraph>
          ColdBoot has no accounts, ads or tracking. Read the{' '}
          <ContactLink href="/coldboot/privacy">
            ColdBoot Privacy Policy
          </ContactLink>{' '}
          and the{' '}
          <ContactLink href="/coldboot/terms">
            ColdBoot Terms of Use
          </ContactLink>
          .
        </Paragraph>
      </PageContent>
    </PageContainer>
  );
};

export default ColdBootSupport;
