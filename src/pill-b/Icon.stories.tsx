import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, iconNames } from './Icon';
import './StoryGallery.css';

const meta = {
  id: 'components-icons',
  title: 'Foundations/Icons',
  component: Icon,
  args: { name: 'search' },
  argTypes: { name: { control: 'select', options: iconNames } },
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'The 24px artwork from the [Figma icon set](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1904).' } },
  },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Individual: Story = {};
export const AllIcons: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ul className="pill-story-icons">
      {iconNames.map((name) => (
        <li key={name}><Icon name={name} /><span>{name}</span></li>
      ))}
    </ul>
  ),
};
