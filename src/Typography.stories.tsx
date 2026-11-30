import type { Meta, StoryObj } from '@storybook/react-vite';
import './colors.css';
import './layout.css';
import './typography.css';
import './Foundations.stories.css';

const styles = [
  { key: "display-condensed-xl", name: "Display/Condensed XL", spec: "Condensed Bold · 64/64", sample: "Celebrate Thanksgiving" },
  { key: "display-xl", name: "Display/XL", spec: "Bold · 56/64 · -1px", sample: "Ideas that change minds" },
  { key: "display-l", name: "Display/L", spec: "SemiBold · 44/52 · -0.5px", sample: "Discover the true meaning" },
  { key: "heading-h1", name: "Heading/H1", spec: "SemiBold · 36/44 · -0.5px", sample: "The Civil War: The Emancipation Proclamation" },
  { key: "heading-h2", name: "Heading/H2", spec: "SemiBold · 28/36", sample: "Latest videos" },
  { key: "heading-h3", name: "Heading/H3", spec: "SemiBold · 24/30", sample: "PragerU Kids" },
  { key: "heading-h4", name: "Heading/H4", spec: "SemiBold · 20/28", sample: "5-Minute Videos" },
  { key: "heading-h5", name: "Heading/H5", spec: "SemiBold · 18/26", sample: "Featured series" },
  { key: "body-l", name: "Body/L", spec: "Regular · 18/28", sample: "Celebrate Thanksgiving with fun, educational videos, lesson plans, and engaging content." },
  { key: "body-m", name: "Body/M", spec: "Regular · 16/24", sample: "Get every new PragerU video delivered to your inbox." },
  { key: "body-m-strong", name: "Body/M Strong", spec: "SemiBold · 16/24", sample: "Alex Clark on What’s Holding Back the MAHA Agenda" },
  { key: "body-s", name: "Body/S", spec: "Regular · 14/20", sample: "By subscribing, you agree to PragerU’s Terms of Use." },
  { key: "caption", name: "Caption", spec: "Regular · 12/16", sample: "5-Minute Videos • Joseph Fornieri" },
  { key: "label-l", name: "Label/L", spec: "Medium · 16/20", sample: "Sign Up" },
  { key: "label-m", name: "Label/M", spec: "Medium · 14/18", sample: "Donate" },
  { key: "label-s", name: "Label/S", spec: "Medium · 12/16", sample: "New episode" },
  { key: "overline", name: "Overline", spec: "SemiBold · 12/16 · 8%", sample: "Foundations" },
];

function Typography() {
  return (
    <main className="foundation-page" data-pu-theme="light">
      <header className="foundation-page__header">
        <p className="pu-type-overline foundation-page__eyebrow">Foundations</p>
        <h1 className="pu-type-display-l">Typography</h1>
        <p className="pu-type-body-l foundation-page__intro">
          Use Roboto across the site. Reserve Roboto Condensed Bold for uppercase editorial displays, such as campaign heroes and series titles.
        </p>
        <a href="https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77/PragerU-Design-System-v1?node-id=2-607">View Typography in Figma</a>
      </header>
      <dl className="type-scale" aria-label="Type scale">
        {styles.map(({ key, name, spec, sample }) => (
          <div key={key} className="type-scale__row">
            <dt>
              <span className="pu-type-label-m">{name}</span>
              <span className="pu-type-caption foundation-page__detail">{spec}</span>
              <code className="foundation-page__detail" title={`--pu-type-${key}`}>{`--pu-type-${key}`}</code>
            </dt>
            <dd className={`pu-type-${key}`}>{sample}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}

const meta = {
  title: 'Foundations/Typography',
  component: Typography,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
} satisfies Meta<typeof Typography>;

export default meta;

export const TypeScale: StoryObj<typeof meta> = {};
