import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { buttonMeta, buttonStories } from './Button.examples';

const meta = {
  ...buttonMeta,
  tags: ['autodocs'],
  id: 'components-button',
  title: 'Components/Button/Primary',
  args: { ...buttonMeta.args, variant: 'primary' },
  parameters: {
    ...buttonMeta.parameters,
    docs: {
      description: {
        component: 'The primary action from [Figma](https://www.figma.com/design/h7W0dZwiInkBNEpQ5z4IMW?node-id=34-3). Use pending while an action is in progress and disabled when it is unavailable. The Figma white label on orange is below WCAG AA contrast for these text sizes.',
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = buttonStories.Default;
export const Hover: Story = buttonStories.Hover;
export const Focus: Story = buttonStories.Focus;
export const Pressed: Story = buttonStories.Pressed;
export const Pending: Story = buttonStories.Pending;
export const Disabled: Story = buttonStories.Disabled;
export const AllVariants: Story = buttonStories.AllVariants;
export const Interactive: Story = buttonStories.Interactive;
