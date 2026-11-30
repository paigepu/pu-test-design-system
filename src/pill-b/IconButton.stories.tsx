import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';
import './StoryGallery.css';

const meta = {
  id: 'components-pill-b-icon-button',
  title: 'Components/Icon Button',
  component: IconButton,
  tags: ['autodocs'],
  args: { label: 'Search', variant: 'filled' },
  argTypes: { variant: { control: 'inline-radio', options: ['filled', 'ghost'] } },
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Filled and Ghost versions from [Figma](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1891). Give each icon button an accessible label.' } },
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Filled: Story = { name: 'Playground' };
export const Ghost: Story = { tags: ['!dev', '!autodocs'], args: { variant: 'ghost' } };
export const AllVariants: Story = {
  name: 'All variants',
  parameters: { controls: { disable: true } },
  render: (args) => (
    <table className="pill-story-matrix">
      <thead>
        <tr><th scope="col">Style</th><th scope="col">Default</th><th scope="col">Hover</th><th scope="col">Disabled</th></tr>
      </thead>
      <tbody>
        {(['filled', 'ghost'] as const).map((variant) => (
          <tr key={variant}>
            <th scope="row">{variant === 'filled' ? 'Filled' : 'Ghost'}</th>
            <td><IconButton {...args} variant={variant} /></td>
            <td><IconButton {...args} variant={variant} data-preview-hover /></td>
            <td><IconButton {...args} variant={variant} disabled /></td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
