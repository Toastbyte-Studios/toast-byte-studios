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
 * The ColdBoot app's privacy policy, served at /coldboot/privacy. The app's
 * Help > Privacy Policy links here, and so should its App Store listing.
 *
 * MAINTENANCE: this page must say exactly what the app does. It mirrors the
 * Privacy text in ColdBoot's src/components/HelpModal.tsx, which lists every
 * permission and every outside service the app calls. When that text
 * changes, change this page in the same release, and the reverse. The
 * coldboot.app paragraph also relies on coldboot-web keeping its Worker's
 * invocation logs off (wrangler.jsonc).
 *
 * @component
 * @returns {JSX.Element} The rendered ColdBoot privacy policy.
 */
const ColdBootPrivacy: React.FC = (): JSX.Element => {
  return (
    <PageContainer>
      <PageContent>
        <PageHeader>
          <h1>ColdBoot Privacy Policy</h1>
        </PageHeader>
        <LastUpdated>Last updated: 1 December 2026</LastUpdated>

        <Paragraph>
          This policy covers the ColdBoot app for iOS and Android, made by
          Toastbyte Studios, LLC (&quot;we&quot;, &quot;us&quot;). Our website
          is covered separately by the{' '}
          <ContactLink href="/privacy">
            Toastbyte Studios privacy policy
          </ContactLink>
          .
        </Paragraph>
        <Paragraph>
          In short: ColdBoot has no accounts, ads, analytics or tracking. What
          you create stays on your device. A few features use free public
          services when you use them, and send only what those features need. We
          do not collect or sell your personal data, and the only personal data
          we receive is what Apple shares about beta testers (section 4).
        </Paragraph>

        <SectionTitle>1. What stays on your device</SectionTitle>
        <Paragraph>
          Your notes, photos and voice logs, checklists, pantry and inventory,
          emergency plan and contacts, GPS trails and waypoints, offline maps
          and settings are stored only on your device. We have no server copy
          and cannot see them.
        </Paragraph>
        <Paragraph>
          <strong>Backups</strong> are files you export from Settings and keep
          wherever you choose. They are not encrypted, so store them somewhere
          you trust. We never receive them.
        </Paragraph>
        <Paragraph>
          Your phone may also include ColdBoot&apos;s data in its own backups
          (such as iCloud or Google backups), depending on your device settings.
          Those are handled by Apple or Google, not by us.
        </Paragraph>

        <SectionTitle>2. Permissions</SectionTitle>
        <Paragraph>
          ColdBoot asks for a permission only when a feature needs it, and you
          can change any of them at any time in your device settings:
        </Paragraph>
        <Paragraph>
          • <strong>Location</strong>: the map, GPS trails and location-based
          tools. In the background only while a trail is recording.
          <br />• <strong>Camera</strong>: the flashlight, note photos, and
          scanning barcodes into your pantry and inventory.
          <br />• <strong>Photo library</strong>: attaching photos to notes.
          <br />• <strong>Microphone</strong>: Voice Log and the Decibel Meter.
          The Decibel Meter keeps no recording.
          <br />• <strong>Contacts</strong>: choosing emergency contacts. Only
          the contacts you pick are saved, and only on your device.
          <br />• <strong>Motion sensors</strong>: the barometer.
        </Paragraph>

        <SectionTitle>3. Features that go online</SectionTitle>
        <Paragraph>
          Nearly every tool works with no signal. These features contact a
          service when you use them, and send only what is listed:
        </Paragraph>
        <Paragraph>
          • <strong>Maps and offline map downloads</strong>:{' '}
          <ContactLink
            href="https://openfreemap.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            OpenFreeMap
          </ContactLink>{' '}
          receives the map areas you view or download.
          <br />• <strong>Naming an offline map</strong>: when you start a map
          download, OpenStreetMap&apos;s{' '}
          <ContactLink
            href="https://nominatim.openstreetmap.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Nominatim
          </ContactLink>{' '}
          receives the coordinates of the map&apos;s centre, once, to suggest a
          name for it. It never runs on its own.
          <br />• <strong>Seasonal Outlook</strong>: our own server,
          coldboot.app, receives only which 10-by-10-degree area of the map you
          are in (hundreds of kilometres across), never your position. It keeps
          no record of the request.
          <br />• <strong>Scanning an unknown barcode</strong>:{' '}
          <ContactLink
            href="https://openfoodfacts.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Food Facts
          </ContactLink>{' '}
          receives only the barcode, to fill in the product&apos;s name and
          calories. For inventory it may pass the barcode on to its sibling,
          Open Products Facts. You can turn this off in Settings &gt; Pantry
          &amp; Inventory.
        </Paragraph>
        <Paragraph>
          Like any website, these services also see your device&apos;s IP
          address, and they handle requests under their own privacy policies.
          Our server, coldboot.app, is hosted by Cloudflare, which processes the
          IP address of each request in order to deliver it and to block abuse.
        </Paragraph>
        <Paragraph>
          <strong>Text my location</strong> opens your Messages app with your
          position filled in. Nothing is sent until you choose the recipients
          and tap Send, and it goes to them, not to us.
        </Paragraph>

        <SectionTitle>4. Information from Apple and Google</SectionTitle>
        <Paragraph>
          If you have chosen in your device settings to share analytics with app
          developers, Apple or Google may give us crash reports and usage
          statistics about ColdBoot. These come to us in a form that does not
          identify you.
        </Paragraph>
        <Paragraph>
          If you test ColdBoot through TestFlight, Apple shares with us the name
          and email address you were invited with (if you were invited by
          email), and any feedback, screenshots and crash reports you choose to
          send. We use them only to run the beta and fix problems.
        </Paragraph>

        <SectionTitle>5. Purchases</SectionTitle>
        <Paragraph>
          ColdBoot is free, with an optional one-time Pro unlock. If you buy it,
          Apple or Google handles the payment under their own terms and privacy
          policies. We never receive your card or payment details. The app
          learns only that the unlock was bought, so it can turn Pro features
          on, and we receive the sales reports Apple and Google give every
          developer.
        </Paragraph>

        <SectionTitle>6. Sharing and sale</SectionTitle>
        <Paragraph>
          We do not sell, rent or trade personal information, and we do not use
          it for advertising or profiling.
        </Paragraph>

        <SectionTitle>7. Deleting your data</SectionTitle>
        <Paragraph>
          There is no account to delete. Uninstalling ColdBoot removes
          everything it stored on your device. Delete any backup files you
          exported, and check your device&apos;s own backups, if you want those
          gone too.
        </Paragraph>

        <SectionTitle>8. Children</SectionTitle>
        <Paragraph>
          ColdBoot is not directed at children under 13, and we do not knowingly
          collect personal information from them.
        </Paragraph>

        <SectionTitle>9. Changes</SectionTitle>
        <Paragraph>
          If ColdBoot starts handling data differently, we will update this page
          and its date, and the app&apos;s Help &gt; Privacy Policy, before the
          change ships.
        </Paragraph>

        <SectionTitle>10. Contact</SectionTitle>
        <Paragraph>
          Questions about this policy:{' '}
          <ContactLink href="mailto:support@toastbyte.studio">
            support@toastbyte.studio
          </ContactLink>
          . See also the{' '}
          <ContactLink href="/coldboot/terms">
            ColdBoot Terms of Use
          </ContactLink>
          .
        </Paragraph>
      </PageContent>
    </PageContainer>
  );
};

export default ColdBootPrivacy;
