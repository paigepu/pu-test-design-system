# PU Test Design System

The PragerU design system in React and TypeScript. Storybook includes the [primary button](https://www.figma.com/design/h7W0dZwiInkBNEpQ5z4IMW?node-id=34-3), [secondary button](https://www.figma.com/design/h7W0dZwiInkBNEpQ5z4IMW?node-id=48-665), and [color palette](https://www.figma.com/design/h7W0dZwiInkBNEpQ5z4IMW?node-id=29-8929).

Each button includes three sizes, six states, and an interactive example. The palette's 81 primitive color tokens are available in `src/colors.css`.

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
