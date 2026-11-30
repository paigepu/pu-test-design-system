import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { label: 'Popular' },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'The outlined [Figma Badge](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-2092) adds emphasis to short labels such as Popular, New series, and Most watched.',
      },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
