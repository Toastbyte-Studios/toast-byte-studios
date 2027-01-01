import type { JSX } from 'react';
import { useLiveProducts } from '../../lib/useLiveProducts';
import { SectionLabel, BackLink, Button, Dot } from '../../styles/primitives';
import {
  Main,
  TitleRow,
  ProductTitle,
  StatusPill,
  Lede,
  ActionRow,
  Columns,
  FeatureRow,
  FeatureNumber,
  FeatureTitle,
  FeatureBody,
  FactRow,
  FactKey,
  FactValue,
  ShotFrame,
  ShotCaption,
  EmbedFrame,
  ScreenshotFrame,
  ThemedImage,
  OtherRow,
  OtherLink,
} from './styles';

interface ProductPageProps {
  /** The catalog key of the product to display. */
  productKey: string;
}

/**
 * ProductPage renders a single product: its lede and links (led by an App
 * Store button for a product that has one), a numbered feature list, a facts
 * table, a live embed, screenshot or screenshot placeholder, and links to the
 * rest of the portfolio.
 *
 * @component
 * @param {ProductPageProps} props - The product key to render.
 * @returns {JSX.Element} The rendered product view.
 */
const ProductPage: React.FC<ProductPageProps> = ({
  productKey,
}): JSX.Element => {
  const products = useLiveProducts();
  const current =
    products.find((product) => product.key === productKey) ?? products[0];
  const others = products.filter((product) => product.key !== current.key);
  const { embed, screenshot } = current;
  const themes = ['light', 'dark'] as const;

  return (
    <Main id="main">
      <BackLink href="/">← Toastbyte Studios</BackLink>
      <TitleRow>
        <Dot $color={current.dot} $size={12} />
        <ProductTitle>{current.name}</ProductTitle>
        <StatusPill>{current.status}</StatusPill>
      </TitleRow>
      <Lede>{current.lede}</Lede>
      <ActionRow>
        {current.appStore && (
          <Button
            href={current.appStore}
            target="_blank"
            rel="noopener noreferrer"
            $variant="primary"
          >
            Download on the App Store
          </Button>
        )}
        <Button
          href={current.site}
          target="_blank"
          rel="noopener noreferrer"
          $variant={current.appStore ? 'secondary' : 'primary'}
        >
          {current.domain}
        </Button>
        {current.repo && (
          <Button
            href={current.repo}
            target="_blank"
            rel="noopener noreferrer"
            $variant="secondary"
          >
            Source on GitHub
          </Button>
        )}
      </ActionRow>

      <Columns>
        <div>
          <SectionLabel>What it does</SectionLabel>
          {current.features.map((feature) => (
            <FeatureRow key={feature.n}>
              <FeatureNumber>{feature.n}</FeatureNumber>
              <div>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureBody>{feature.body}</FeatureBody>
              </div>
            </FeatureRow>
          ))}
        </div>
        <div>
          <SectionLabel>Details</SectionLabel>
          {current.facts.map((fact) => (
            <FactRow key={fact.k}>
              <FactKey>{fact.k}</FactKey>
              <FactValue>{fact.v}</FactValue>
            </FactRow>
          ))}
          {embed ? (
            <EmbedFrame
              href={embed.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {themes.map((theme) => (
                <ThemedImage
                  key={theme}
                  $theme={theme}
                  src={`${embed.src}?theme=${theme}`}
                  alt={embed.alt}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </EmbedFrame>
          ) : screenshot ? (
            <ScreenshotFrame>
              {themes.map((theme) => (
                <ThemedImage
                  key={theme}
                  $theme={theme}
                  src={screenshot[theme]}
                  alt={screenshot.alt}
                  width={screenshot.width}
                  height={screenshot.height}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </ScreenshotFrame>
          ) : (
            <ShotFrame aria-hidden="true">
              <ShotCaption>{current.shot}</ShotCaption>
            </ShotFrame>
          )}
        </div>
      </Columns>

      <OtherRow>
        {others.map((other) => (
          <OtherLink key={other.key} href={`/product/${other.key}`}>
            <Dot $color={other.dot} $size={8} />
            {other.name}
          </OtherLink>
        ))}
      </OtherRow>
    </Main>
  );
};

export default ProductPage;
