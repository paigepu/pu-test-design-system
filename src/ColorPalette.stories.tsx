import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto/latin-500.css';
import '@fontsource/roboto/latin-600.css';
import './colors.css';
import colorSource from './colors.css?raw';
import './ColorPalette.stories.css';

const [primitiveSource, lightSource, darkSource] = Array.from(
  colorSource.matchAll(/\{([^}]+)\}/g),
  ([, declarations]) => declarations,
);

const primitives = Array.from(
  primitiveSource.matchAll(/(--pu-([a-z]+)(?:-([\w-]+))?): ([^;]+);/g),
  ([, token, family, step, value]) => ({ token, family, step, value }),
);

const families = [...new Set(primitives.map(({ family }) => family))];
const roles = ['bg', 'text', 'border', 'icon'];

function swatchStyle(token: string): CSSProperties {
  return { '--swatch-color': `var(${token})` } as CSSProperties;
}

function SemanticPalette({ theme, source }: { theme: 'Light' | 'Dark'; source: string }) {
  const tokens = Array.from(
    source.matchAll(/(--pu-color-([a-z]+)-([\w-]+)): var\((--pu-[\w-]+)\);/g),
    ([, token, role, name, alias]) => ({ token, role, name, alias }),
  );

  return (
    <section className="color-mode" data-pu-theme={theme === 'Dark' ? 'dark' : 'light'}>
      <h3>{theme} mode</h3>
      {roles.map((role) => (
        <div key={role} className="color-mode__group">
          <h4>{role}</h4>
          <ul>
            {tokens.filter((token) => token.role === role).map(({ token, name, alias }) => (
              <li key={token}>
                <span className="color-mode__chip" style={swatchStyle(token)} aria-hidden="true" />
                <span>{role}/{name}</span>
                <code title={alias}>{alias}</code>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function PragerUColorPalette() {
  return (
    <main className="color-palette" data-pu-theme="light">
      <header>
        <p className="color-palette__eyebrow">Foundations</p>
        <h1>Color</h1>
        <p>Primitives hold the raw colors. Use semantic tokens to apply colors by role in Light and Dark modes.</p>
        <a href="https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77/PragerU-Design-System-v1?node-id=2-141">
          View Color in Figma
        </a>
      </header>
      <section aria-labelledby="color-primitives">
        <h2 id="color-primitives">Primitives</h2>
        {families.map((family) => (
          <section className="color-family" key={family}>
            <h3>{family}</h3>
            <ul>
              {primitives.filter((primitive) => primitive.family === family).map(({ token, step, value }) => (
                <li key={token} title={token}>
                  <div className="color-family__chip" style={swatchStyle(token)} aria-hidden="true" />
                  <strong>{step || family}</strong>
                  <code>{value}</code>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>
      <section aria-labelledby="color-semantics">
        <h2 id="color-semantics">Semantic tokens</h2>
        <div className="color-modes">
          <SemanticPalette theme="Light" source={lightSource} />
          <SemanticPalette theme="Dark" source={darkSource} />
        </div>
      </section>
    </main>
  );
}

const meta = {
  id: 'foundations-color-palette',
  title: 'Foundations/Color',
  component: PragerUColorPalette,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
} satisfies Meta<typeof PragerUColorPalette>;

export default meta;

export const BrandRamps: StoryObj<typeof meta> = { name: 'Color tokens' };
