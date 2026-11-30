import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { ButtonVariantMatrix, buttonMeta, buttonStories, matrixParameters } from './Button.examples';

const meta = {
  ...buttonMeta,
  tags: ['autodocs'],
  id: 'components-button',
  title: 'Components/Button',
  args: { ...buttonMeta.args, variant: 'primary' },
  parameters: {
    ...buttonMeta.parameters,
    docs: {
      description: {
        component: 'Choose the [Primary](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1698) or [Secondary](https://www.figma.com/design/8Uf6aADFis9HclGiNACVcT/PU-Design-System?node-id=1-1359) variant. Use pending while an action is in progress and disabled when it is unavailable. The Primary white label on orange is below WCAG AA contrast for these text sizes.',
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = { ...buttonStories.Interactive };

export const AllVariants: Story = {
  name: 'All variants',
  parameters: matrixParameters,
  render: (args) => (
    <div className="button-variant-groups">
      <ButtonVariantMatrix {...args} variant="primary" />
      <ButtonVariantMatrix {...args} variant="secondary" />
    </div>
  ),
};

// Direct URLs to the earlier review stories remain available.
export const Default: Story = { ...buttonStories.Default, tags: ['!dev', '!autodocs'] };
export const Hover: Story = { ...buttonStories.Hover, tags: ['!dev', '!autodocs'] };
export const Focus: Story = { ...buttonStories.Focus, tags: ['!dev', '!autodocs'] };
export const Pressed: Story = { ...buttonStories.Pressed, tags: ['!dev', '!autodocs'] };
export const Pending: Story = { ...buttonStories.Pending, tags: ['!dev', '!autodocs'] };
export const Disabled: Story = { ...buttonStories.Disabled, tags: ['!dev', '!autodocs'] };
export const Interactive: Story = { ...buttonStories.Interactive, tags: ['!dev', '!autodocs'] };
