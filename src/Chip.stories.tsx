import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip, chipVariants } from './Chip';

const meta = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { label: 'Video · 5 min', variant: 'default', showIcon: false },
  argTypes: {
    variant: { control: 'select', options: chipVariants },
    icon: { control: false },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'The 24px [Figma Chip](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-2073) displays metadata, series, content type, or status. Use Overlay on thumbnails, Warm for premium content, and New for the orange treatment. Keep labels to three words or fewer.',
      },
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  name: 'All variants',
  parameters: { controls: { exclude: ['variant'] } },
  render: (args) => (
    <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--pu-spacing-4)', padding: 0, listStyle: 'none' }}>
      {chipVariants.map((variant) => (
        <li key={variant} style={{ display: 'grid', justifyItems: 'start', gap: 'var(--pu-spacing-2)' }}>
          <Chip {...args} variant={variant} />
          <span style={{ color: 'var(--pu-color-text-secondary)', font: '12px/16px system-ui, sans-serif', textTransform: 'capitalize' }}>{variant}</span>
        </li>
      ))}
    </ul>
  ),
};
export const WithIcon: Story = { name: 'With icon', args: { showIcon: true } };
