# PU Test Design System

The PragerU design system in React and TypeScript. The [PU Design System Figma file](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=0-1) follows the same Foundations and Components structure as Storybook.

## Foundations

- [Color](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-567) defines 46 primitive colors and 38 semantic roles in `src/colors.css`. Light is the default. Set `data-pu-theme="dark"` on a container for Dark mode.
- [Typography](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1093) defines 17 type styles in `src/typography.css`. Each style has a `--pu-type-*` font token and a `.pu-type-*` class for the full treatment, including letter spacing and casing.
- [Spacing, Radius & Elevation](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1196) documents spacing, radius, elevation, focus, and grid tokens in `src/layout.css`.
- [Icons](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1904) contains the 24px icon catalog.

## Components

- Button · [Primary](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1698) and [Secondary](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1359). Both have three sizes and six states.
- [Icon Button](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1891)
- [Text Field](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1921)
- [Search Field](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1952)
- [Checkbox](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1959)
- [Switch](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1988)
- [Chip](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-2073)
- [Badge](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-2092)

The Pill B controls use native HTML and the color, spacing, and radius tokens. Their text follows the Inter treatments specified on the component frames.

## Run locally

Use Node.js 22.12 or later and npm 10 or later.

```sh
npm ci
npm run storybook
```

Open http://localhost:6006.

## Build for hosting

```sh
npm run typecheck
npm run build-storybook
```

The static site is generated in `storybook-static/`.
