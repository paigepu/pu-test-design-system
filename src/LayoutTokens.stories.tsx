import type { Meta, StoryObj } from '@storybook/react-vite';
import './colors.css';
import './layout.css';
import './typography.css';
import './Foundations.stories.css';

const spacing = [
  { name: 'spacing/0', token: '--pu-spacing-0', value: '0px' },
  { name: 'spacing/1', token: '--pu-spacing-1', value: '4px' },
  { name: 'spacing/2', token: '--pu-spacing-2', value: '8px' },
  { name: 'spacing/3', token: '--pu-spacing-3', value: '12px' },
  { name: 'spacing/4', token: '--pu-spacing-4', value: '16px' },
  { name: 'spacing/5', token: '--pu-spacing-5', value: '20px' },
  { name: 'spacing/6', token: '--pu-spacing-6', value: '24px' },
  { name: 'spacing/8', token: '--pu-spacing-8', value: '32px' },
  { name: 'spacing/10', token: '--pu-spacing-10', value: '40px' },
  { name: 'spacing/12', token: '--pu-spacing-12', value: '48px' },
  { name: 'spacing/16', token: '--pu-spacing-16', value: '64px' },
  { name: 'spacing/20', token: '--pu-spacing-20', value: '80px' },
  { name: 'spacing/24', token: '--pu-spacing-24', value: '96px' },
];

const radii = [
  { name: 'radius/none', token: '--pu-radius-none', value: '0px', usage: 'Full-bleed media' },
  { name: 'radius/xs', token: '--pu-radius-xs', value: '4px', usage: 'Tags, small chips' },
  { name: 'radius/sm', token: '--pu-radius-sm', value: '6px', usage: 'Buttons, inputs' },
  { name: 'radius/md', token: '--pu-radius-md', value: '12px', usage: 'Cards, thumbnails' },
  { name: 'radius/lg', token: '--pu-radius-lg', value: '16px', usage: 'Modals, panels' },
  { name: 'radius/full', token: '--pu-radius-full', value: '9999px', usage: 'Avatars, pills, icon buttons' },
];

const effects = [
  { name: 'Elevation/1 Low', token: '--pu-elevation-1', usage: 'Cards at rest' },
  { name: 'Elevation/2 Medium', token: '--pu-elevation-2', usage: 'Hover cards, dropdowns' },
  { name: 'Elevation/3 High', token: '--pu-elevation-3', usage: 'Modals, popovers' },
  { name: 'Focus/Ring', token: '--pu-focus-ring', usage: 'Keyboard focus on interactive elements' },
];

function LayoutTokens() {
  return (
    <main className="foundation-page" data-pu-theme="light">
      <header className="foundation-page__header">
        <p className="pu-type-overline foundation-page__eyebrow">Foundations</p>
        <h1 className="pu-type-display-l">Spacing, Radius &amp; Elevation</h1>
        <p className="pu-type-body-l foundation-page__intro">
          The scale uses a 4px base grid. Layouts use 12 columns, a 1280px maximum content width, 24px desktop gutters, and 16px mobile margins.
        </p>
        <a href="https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77/PragerU-Design-System-v1?node-id=2-697">View these tokens in Figma</a>
      </header>
      <section aria-labelledby="spacing-title">
        <h2 id="spacing-title" className="pu-type-heading-h3">Spacing</h2>
        <dl className="spacing-scale">
          {spacing.map(({ name, token, value }) => (
            <div key={token} className="spacing-scale__row">
              <dt className="pu-type-label-m" title={token}>{name}</dt>
              <dd className="pu-type-caption foundation-page__detail">
                <span>{value}</span>
                <span className="spacing-scale__bar" style={{ inlineSize: `var(${token})` }} data-zero={value === '0px'} aria-hidden="true" />
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="radius-title">
        <h2 id="radius-title" className="pu-type-heading-h3">Radius</h2>
        <ul className="radius-scale">
          {radii.map(({ name, token, value, usage }) => (
            <li key={token} title={token}>
              <div className="radius-scale__swatch" style={{ borderRadius: `var(${token})` }} aria-hidden="true" />
              <p className="pu-type-label-m">{name} · {value}</p>
              <p className="pu-type-caption foundation-page__detail">{usage}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="elevation-title">
        <h2 id="elevation-title" className="pu-type-heading-h3">Elevation</h2>
        <ul className="elevation-scale">
          {effects.map(({ name, token, usage }) => (
            <li key={token} style={{ boxShadow: `var(${token})` }}>
              <p className="pu-type-label-l">{name}</p>
              <p className="pu-type-body-s">{usage}</p>
              <code className="foundation-page__detail">{token}</code>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

const meta = {
  title: 'Foundations/Spacing, Radius & Elevation',
  component: LayoutTokens,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
} satisfies Meta<typeof LayoutTokens>;

export default meta;

export const TokenScale: StoryObj<typeof meta> = {};
