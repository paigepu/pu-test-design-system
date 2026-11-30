import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';
import './StoryGallery.css';

const meta = {
  title: 'Components/Pill B/Icon Button',
  component: IconButton,
  tags: ['autodocs'],
  args: { label: 'Search', variant: 'filled' },
  argTypes: { variant: { control: 'inline-radio', options: ['filled', 'ghost'] } },
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Filled and Ghost versions from [Figma](https://www.figma.com/design/F9meYKiydfDBoNzQkNWf77?node-id=53-385). Give each icon button an accessible label.' } },
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Filled: Story = {};
export const Ghost: Story = { args: { variant: 'ghost' } };
export const AllVariants: Story = {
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
