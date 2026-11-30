import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchField } from './Fields';

const meta = {
  id: 'components-pill-b-search-field',
  title: 'Components/Search Field',
  component: SearchField,
  tags: ['autodocs'],
  args: { label: 'Search', placeholder: 'Search' },
  parameters: {
    docs: { description: { component: 'Native search input with the Default and Focused styles from [Figma](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1952).' } },
  },
} satisfies Meta<typeof SearchField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Focused: Story = { render: (args) => <SearchField {...args} data-preview-focus /> };
