import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './SelectionControls';

const meta = {
  id: 'components-pill-b-checkbox',
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: 'Send me the weekly newsletter', hint: 'One email every Friday.' },
  parameters: {
    docs: { description: { component: 'The checkbox and its optional hint from [Figma](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1959).' } },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const OffDisabled: Story = { args: { disabled: true } };
export const OnDisabled: Story = { args: { defaultChecked: true, disabled: true } };
