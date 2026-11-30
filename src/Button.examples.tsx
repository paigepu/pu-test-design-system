import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, type ButtonProps } from './Button';
import './Button.stories.css';

type Story = StoryObj<typeof Button>;

export const buttonMeta = {
  component: Button,
  args: { children: 'Explore plans', size: 'md', pending: false, disabled: false },
  argTypes: {
    children: { name: 'Label', control: 'text' },
    size: { control: 'inline-radio', options: ['md', 'sm', 'xs'] },
    pending: { control: 'boolean' },
    disabled: { control: 'boolean' },
    type: { control: 'select', options: ['button', 'submit', 'reset'] },
    variant: { control: false },
  },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Button>;

type PreviewState = 'hover' | 'focus' | 'pressed';

const Default: Story = {};

const Hover: Story = {
  render: (args) => <Button {...args} data-button-preview="hover" />,
};

const Focus: Story = {
  render: (args) => <Button {...args} data-button-preview="focus" />,
};

const Pressed: Story = {
  render: (args) => <Button {...args} data-button-preview="pressed" />,
};

const Pending: Story = {
  args: { pending: true },
};

const Disabled: Story = {
  args: { disabled: true },
};

const states: {
  name: string;
  preview?: PreviewState;
  props?: Pick<ButtonProps, 'pending' | 'disabled'>;
}[] = [
  { name: 'Default' },
  { name: 'Hover', preview: 'hover' },
  { name: 'Focus', preview: 'focus' },
  { name: 'Pressed', preview: 'pressed' },
  { name: 'Pending', props: { pending: true } },
  { name: 'Disabled', props: { disabled: true } },
];

const sizes = ['md', 'sm', 'xs'] as const;

const AllVariants: Story = {
  name: 'All variants',
  parameters: { layout: 'padded', controls: { exclude: ['size', 'pending', 'disabled', 'type'] } },
  render: (args) => (
    <div className="button-variants">
      <table>
        <thead>
          <tr>
            <th scope="col">Size</th>
            {states.map(({ name }) => <th key={name} scope="col">{name}</th>)}
          </tr>
        </thead>
        <tbody>
          {sizes.map((size) => (
            <tr key={size}>
              <th scope="row">{size.toUpperCase()}</th>
              {states.map(({ name, preview, props }) => (
                <td key={name}>
                  <Button {...args} {...props} size={size} data-button-preview={preview} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

function InteractiveExample(args: ButtonProps) {
  const [activations, setActivations] = useState(0);

  return (
    <div className="button-interactive">
      <Button {...args} onClick={() => setActivations((current) => current + 1)} />
      <output aria-live="polite">Activations: {activations}</output>
    </div>
  );
}

const Interactive: Story = {
  render: (args) => <InteractiveExample {...args} />,
};

export const buttonStories = { Default, Hover, Focus, Pressed, Pending, Disabled, AllVariants, Interactive };
