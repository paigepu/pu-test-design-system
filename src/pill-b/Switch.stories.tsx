import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './SelectionControls';

const meta = {
  title: 'Components/Pill B/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { label: 'Autoplay next video' },
  parameters: {
    docs: { description: { component: 'The on, off, and disabled states from [Figma](https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77?node-id=53-520).' } },
  },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const OffDisabled: Story = { args: { disabled: true } };
export const OnDisabled: Story = { args: { defaultChecked: true, disabled: true } };
