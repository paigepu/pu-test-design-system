import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './SelectionControls';

const meta = {
  id: 'components-pill-b-switch',
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { label: 'Autoplay next video' },
  parameters: {
    docs: { description: { component: 'The on, off, and disabled states from [Figma](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1988).' } },
  },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const OffDisabled: Story = { args: { disabled: true } };
export const OnDisabled: Story = { args: { defaultChecked: true, disabled: true } };
