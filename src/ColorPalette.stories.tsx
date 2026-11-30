import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import './colors.css';
import colorSource from './colors.css?raw';
import './ColorPalette.stories.css';

const ramps = [
  { key: 'blue', name: 'Blue', base: 700, lightInkFrom: 600 },
  { key: 'orange', name: 'Orange', base: 300, lightInkFrom: 500 },
  { key: 'secondary-blue', name: 'Secondary blue', base: 500, lightInkFrom: 600 },
  { key: 'teal', name: 'Teal', base: 600, lightInkFrom: 500 },
  { key: 'forest-green', name: 'Forest green', base: 500, lightInkFrom: 600 },
  { key: 'lime', name: 'Lime', base: 400, lightInkFrom: 600 },
  { key: 'yellow', name: 'Yellow', base: 200, lightInkFrom: 600 },
  { key: 'red', name: 'Red', base: 600, lightInkFrom: 500 },
  { key: 'purple', name: 'Purple', base: 700, lightInkFrom: 600 },
];

const steps = [100, 200, 300, 400, 500, 600, 700, 800, 900];
const prefix = '--cg-primitive-color-prageru-';
const colors = new Map(
  [...colorSource.matchAll(/(--cg-primitive-color-prageru-[\w-]+): (#[A-F0-9]{6});/g)]
    .map(([, token, hex]) => [token, hex]),
);

function getSwatch(key: string, step: number) {
  const token = `${prefix}${key}-${step}`;
  const hex = colors.get(token);

  if (!hex) {
    throw new Error(`Missing palette token ${token}`);
  }

  return {
    hex,
    rgb: [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16)).join(', '),
    name: `color/prageru-${key}/${step}`,
    style: { '--swatch-color': `var(${token})` } as CSSProperties,
  };
}

function PragerUColorPalette() {
  return (
    <main className="color-palette">
      <header>
        <h1>PragerU color palette</h1>
        <p>Nine brand ramps, from 100 (lightest) to 900 (darkest).</p>
        <a href="https://www.figma.com/design/h7W0dZwiInkBNEpQ5z4IMW?node-id=29-8929">
          View the palette in Figma
        </a>
      </header>
      {ramps.map(({ key, name, base, lightInkFrom }, index) => {
        const baseColor = getSwatch(key, base);

        return (
          <section className="color-ramp" key={key} aria-labelledby={`ramp-${key}`}>
            <div className="color-ramp__base" style={baseColor.style} data-light-ink={base >= lightInkFrom}>
              <p>{index < 2 ? 'Primary brand color' : 'Supporting brand color'}</p>
              <h2 id={`ramp-${key}`}>{name}</h2>
              <code>{baseColor.name}</code>
              <code>{baseColor.hex}</code>
            </div>
            <ol className="color-ramp__swatches">
              {steps.map((step) => {
                const swatch = getSwatch(key, step);

                return (
                  <li
                    className="color-ramp__swatch"
                    key={step}
                    style={swatch.style}
                    data-light-ink={step >= lightInkFrom}
                  >
                    <strong>{step}</strong>
                    <code className="color-ramp__token" title={swatch.name}>{swatch.name}</code>
                    <code>{swatch.hex}</code>
                    <code>RGB {swatch.rgb}</code>
                    {step === base && <span>Source base</span>}
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </main>
  );
}

const meta = {
  title: 'Foundations/Color palette',
  component: PragerUColorPalette,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
} satisfies Meta<typeof PragerUColorPalette>;

export default meta;

export const BrandRamps: StoryObj<typeof meta> = { name: 'Brand ramps' };
