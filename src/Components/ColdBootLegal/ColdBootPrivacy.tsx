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
 * invocation logs off (wrangler.jsonc). The health section was written
 * against ColdBoot's stores/MedicalIdStore.ts (device only, in backups,
 * shared only from its Share button) and the absence of any HealthKit or
 * Health Connect code; re-check it if either changes. Nearby Sync (section
 * 1) was written against ColdBoot's src/sync (PR 632): what it sends, that
 * it goes device to device over encrypted peer-to-peer Wi-Fi, and what
 * stays on each device.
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
        <LastUpdated>Last updated: 22 December 2026</LastUpdated>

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
          In short: ColdBoot has no accounts or ads, and contains no analytics,
          crash-reporting or tracking code. What you create stays on your
          devices, including any health details you add to your Medical ID. If
          you pair an iPhone or iPad with Nearby Sync, it goes straight to that
          device, never to us or any other server (section 1). A few features
          use free public services when you use them, and send only what those
          features need. We do not collect or sell your personal data. Apple and
          Google may pass some information to us, described in section 5.
        </Paragraph>

        <SectionTitle>1. What stays on your devices</SectionTitle>
        <Paragraph>
          Your notes, photos and voice logs, checklists, pantry and inventory,
          emergency plan and contacts, Medical ID, GPS trails and waypoints,
          barometer readings, offline maps and settings are stored on your
          device, and nowhere else unless you use Nearby Sync or Backups below.
          We have no server copy and cannot see them.
        </Paragraph>
        <Paragraph>
          <strong>Nearby Sync</strong> (iPhone and iPad) keeps two of your
          devices the same once you pair them. Pairing is done side by side: one
          device shows a code, the other enters it, and both show a number you
          confirm matches. After that, while ColdBoot is open on both and they
          are near each other, they send your notes (with their photos and voice
          logs), checklists, pantry and inventory, emergency plan and contacts,
          Medical ID, GPS trails and waypoints, bookmarks, trip plan, radio logs
          and call signs straight to each other, encrypted, over Wi-Fi and
          without the internet. Nothing goes to us or to any server. Settings,
          barometer readings, offline maps and rally-point map pictures stay on
          each device. Unpairing stops it, and each device keeps what it has.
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

        <SectionTitle>2. Health information</SectionTitle>
        <Paragraph>
          The Emergency Planner includes a <strong>Medical ID</strong>: your
          name, date of birth, blood type, allergies, medications, conditions
          and any other notes you choose to add, so a responder or a companion
          can read them off your phone. Every field is optional.
        </Paragraph>
        <Paragraph>
          • It is stored on your device, and on any iPhone or iPad you pair with
          Nearby Sync (section 1). It is never sent to us or to any of the
          services in section 4.
          <br />• It is included in the backups you export from Settings, which
          are not encrypted.
          <br />• Apart from Nearby Sync, those backups and your device&apos;s
          own backups (section 1), it leaves your device only if you tap Share
          on the Medical ID screen, and then it goes only where you send it.
          <br />• You can remove it at any time from the Medical ID screen. A
          synced device removes it too at the next sync, unless it was changed
          there since. Backups you saved earlier keep their copy.
        </Paragraph>
        <Paragraph>
          ColdBoot does not read from or write to Apple Health or Google Health
          Connect. Its first aid and health reference is built into the app, so
          reading it sends nothing to anyone.
        </Paragraph>

        <SectionTitle>3. Permissions</SectionTitle>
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
          <br />• <strong>Notifications</strong>: trip check-ins and the
          reminders you turn on. They are scheduled on your device; nothing is
          sent to it from a server.
          <br />• <strong>Local network</strong> (iPhone and iPad): Nearby Sync,
          to find and talk to your other device. Asked when you first pair.
        </Paragraph>

        <SectionTitle>4. Features that go online</SectionTitle>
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
        <Paragraph>
          <strong>ColdBoot Pro</strong> is bought through the App Store or
          Google Play, which handle the payment under their own terms. When the
          app opens, it asks the store whether your account owns Pro and keeps
          the answer on your device, so Pro works offline. We do not receive
          your payment details.
        </Paragraph>

        <SectionTitle>5. Information from Apple and Google</SectionTitle>
        <Paragraph>
          ColdBoot itself contains no analytics or crash-reporting code.
          Separately, if you have chosen in your device settings to share
          analytics with app developers, Apple or Google may give us crash
          reports and usage statistics about ColdBoot. These come to us in a
          form that does not identify you.
        </Paragraph>
        <Paragraph>
          If you test ColdBoot through TestFlight, Apple shares with us the name
          and email address you were invited with (if you were invited by
          email), and any feedback, screenshots and crash reports you choose to
          send. We use them only to run the beta and fix problems.
        </Paragraph>

        <SectionTitle>6. Sharing and sale</SectionTitle>
        <Paragraph>
          We do not sell, rent or trade personal information, and we do not use
          it, health information included, for advertising or profiling.
        </Paragraph>

        <SectionTitle>7. Deleting your data</SectionTitle>
        <Paragraph>
          There is no account to delete. Uninstalling ColdBoot removes
          everything it stored on your device. A device you synced with keeps
          its own copy: delete ColdBoot there too. Delete any backup files you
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
