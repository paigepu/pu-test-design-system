import type { Preview } from '@storybook/react-vite';

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          'Foundations', ['Color', 'Typography', 'Spacing, Radius & Elevation', 'Icons'],
          'Components', ['Button', 'Icon Button', 'Text Field', 'Search Field', 'Checkbox', 'Switch', 'Chip', 'Badge'],
        ],
      },
    },
  },
};

export default preview;
