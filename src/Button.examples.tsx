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
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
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

export function ButtonVariantMatrix({ variant = 'primary', ...args }: ButtonProps) {
  return (
    <div className="button-variants">
      <table>
        <caption>{variant === 'primary' ? 'Primary' : 'Secondary'}</caption>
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
                  <Button {...args} {...props} variant={variant} size={size} data-button-preview={preview} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const matrixParameters = {
  layout: 'padded',
  controls: { exclude: ['variant', 'size', 'pending', 'disabled', 'type'] },
} as const;

const AllVariants: Story = {
  name: 'All variants',
  parameters: matrixParameters,
  render: (args) => <ButtonVariantMatrix {...args} />,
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
