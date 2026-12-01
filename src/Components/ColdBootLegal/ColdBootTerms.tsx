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
 * The ColdBoot app's terms of use, served at /coldboot/terms. The app's
 * Help > Terms of Use summarises these and links here.
 *
 * MAINTENANCE: keep the safety, accuracy and licensing points in step with
 * the Terms text in ColdBoot's src/components/HelpModal.tsx, and the data
 * credits in step with the app's Settings > Attributions.
 *
 * @component
 * @returns {JSX.Element} The rendered ColdBoot terms of use.
 */
const ColdBootTerms: React.FC = (): JSX.Element => {
  return (
    <PageContainer>
      <PageContent>
        <PageHeader>
          <h1>ColdBoot Terms of Use</h1>
        </PageHeader>
        <LastUpdated>Last updated: 1 December 2026</LastUpdated>

        <Paragraph>
          These terms cover your use of the ColdBoot app, made by Toastbyte
          Studios, LLC (&quot;we&quot;, &quot;us&quot;). By installing or using
          ColdBoot you agree to them. If you don&apos;t agree, don&apos;t use
          the app.
        </Paragraph>

        <SectionTitle>1. Not a substitute for help or training</SectionTitle>
        <Paragraph>
          ColdBoot is a reference and planning aid. It is not a substitute for
          professional medical care, emergency services, or proper navigation,
          survival and safety training. In an emergency, contact local emergency
          services first.
        </Paragraph>

        <SectionTitle>2. Accuracy</SectionTitle>
        <Paragraph>
          Readings from your device, such as GPS position, compass heading,
          barometric pressure, sound level and battery estimates, depend on its
          hardware and can be wrong. Reference content is general information
          and may not fit your situation. Data from outside services, such as
          maps, seasonal outlooks and product details, can be incomplete or out
          of date. Check anything critical against another source and use your
          own judgment.
        </Paragraph>

        <SectionTitle>3. Your use</SectionTitle>
        <Paragraph>
          You are responsible for using ColdBoot lawfully and safely. Some
          features relate to activities that need a licence or are regulated:
          transmitting on many radio frequencies, including amateur repeaters,
          requires a licence. The flashlight&apos;s strobe can trigger seizures
          in people with photosensitive epilepsy.
        </Paragraph>

        <SectionTitle>4. Licence</SectionTitle>
        <Paragraph>
          We grant you a personal, non-exclusive, non-transferable licence to
          use ColdBoot on devices you own or control. The app, its name and
          logo, and its content belong to Toastbyte Studios, LLC, and all rights
          not granted here are reserved. Don&apos;t copy, resell or redistribute
          the app, or reverse-engineer it except where the law allows.
        </Paragraph>
        <Paragraph>
          If you got ColdBoot from the App Store, Apple&apos;s{' '}
          <ContactLink
            href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Licensed Application End User License Agreement
          </ContactLink>{' '}
          also applies. Where it and these terms differ, these terms apply to
          the extent that agreement allows.
        </Paragraph>

        <SectionTitle>5. Pro unlock</SectionTitle>
        <Paragraph>
          ColdBoot is free, with an optional one-time Pro unlock sold through
          the App Store or Google Play. The store&apos;s own terms cover payment
          and refunds. A purchase unlocks Pro on devices signed in to the same
          store account, and can be restored from the app if you reinstall.
        </Paragraph>

        <SectionTitle>6. Data from others</SectionTitle>
        <Paragraph>
          Some of what ColdBoot shows comes from others, under their own
          licences:
        </Paragraph>
        <Paragraph>
          • Maps © OpenMapTiles and © OpenStreetMap contributors, available
          under the Open Database License, served by OpenFreeMap.
          <br />• Seasonal forecasts: ECMWF SEAS5, via Open-Meteo open data,
          both licensed CC BY 4.0.
          <br />• Product details from Open Food Facts and Open Products Facts,
          available under the Open Database License.
          <br />• Other credits are listed in the app under Settings &gt;
          Attributions.
        </Paragraph>

        <SectionTitle>7. Test versions</SectionTitle>
        <Paragraph>
          Beta versions, such as those on TestFlight, are unfinished. They may
          contain bugs, lose data or change without notice, so keep a backup of
          anything you can&apos;t afford to lose.
        </Paragraph>

        <SectionTitle>8. No warranty</SectionTitle>
        <Paragraph>
          ColdBoot is provided &quot;as is&quot; and &quot;as available&quot;,
          without warranties of any kind, express or implied, including fitness
          for a particular purpose. We don&apos;t promise the app or any online
          feature will always be available, accurate or free of errors.
        </Paragraph>

        <SectionTitle>9. Limitation of liability</SectionTitle>
        <Paragraph>
          To the fullest extent permitted by law, Toastbyte Studios, LLC is not
          liable for any loss or harm arising from your use of, or reliance on,
          ColdBoot. Some places don&apos;t allow these limits, so they may not
          all apply to you.
        </Paragraph>

        <SectionTitle>10. Changes and ending</SectionTitle>
        <Paragraph>
          We may update these terms. We&apos;ll post changes here with a new
          date, and continuing to use ColdBoot after that means you accept them.
          You can stop at any time by uninstalling the app.
        </Paragraph>

        <SectionTitle>11. Governing law</SectionTitle>
        <Paragraph>
          These terms are governed by the laws of the State of Nevada, USA,
          except where the law of the country you live in says otherwise.
        </Paragraph>

        <SectionTitle>12. Contact</SectionTitle>
        <Paragraph>
          Questions about these terms:{' '}
          <ContactLink href="mailto:support@toastbyte.studio">
            support@toastbyte.studio
          </ContactLink>
          . See also the{' '}
          <ContactLink href="/coldboot/privacy">
            ColdBoot Privacy Policy
          </ContactLink>
          .
        </Paragraph>
      </PageContent>
    </PageContainer>
  );
};

export default ColdBootTerms;
