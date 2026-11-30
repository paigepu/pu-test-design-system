# PU Test Design System

A React and TypeScript Storybook starter. It includes a sample Button with default and disabled stories.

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
