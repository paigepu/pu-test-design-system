# PU Test Design System

The PragerU design system in React and TypeScript. Storybook includes the [primary button](https://www.figma.com/design/h7W0dZwiInkBNEpQ5z4IMW?node-id=34-3), [secondary button](https://www.figma.com/design/h7W0dZwiInkBNEpQ5z4IMW?node-id=48-665), and [color palette](https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77/PragerU-Design-System-v1?node-id=2-141).

Each button includes three sizes, six states, and an interactive example. The v1 palette defines 46 primitive colors and 38 semantic roles in `src/colors.css`. Light is the default. Set `data-pu-theme="dark"` on a container to use the Dark roles inside it.

## Pill B components

Under Components, Storybook lists Button, Icon Button, Text Field, Search Field, Checkbox, and Switch. The Button playground and variant grid cover both Primary and Secondary. The Pill B controls and the 24px icon catalog come from the [v1 Components page](https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77?node-id=2-132). The icon catalog lives under Foundations. The controls use native HTML and the v1 color, spacing, and radius tokens. Their text follows the Inter treatments specified on the component frames.

## Typography and layout

Import `src/typography.css` for the 17 type styles. Each style has a `--pu-type-*` font token and a `.pu-type-*` class. Use the classes to apply letter spacing and casing alongside the font.

Import `src/layout.css` for spacing, radius, elevation, the focus ring, and grid settings. Storybook demonstrates the values from the [Typography](https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77/PragerU-Design-System-v1?node-id=2-607) and [Spacing, Radius & Elevation](https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77/PragerU-Design-System-v1?node-id=2-697) frames.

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
