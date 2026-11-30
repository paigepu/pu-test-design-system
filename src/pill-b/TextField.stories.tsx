import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './Fields';

const email = 'you@example.com';
const hint = 'We will only use this to send receipts.';

const meta = {
  id: 'components-pill-b-text-field',
  title: 'Components/Text Field',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Email address', type: 'email', placeholder: email, hint },
  parameters: {
    docs: { description: { component: 'Editable input, hint and error treatment from [Figma](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1921).' } },
  },
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: email } };
export const Focused: Story = { args: { defaultValue: email }, render: (args) => <TextField {...args} data-preview-focus /> };
export const Error: Story = { args: { defaultValue: email, error: hint } };
export const Disabled: Story = { args: { disabled: true } };
export const LeadingIcon: Story = { args: { showLeadingIcon: true } };
