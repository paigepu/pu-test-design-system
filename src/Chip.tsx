import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import defaultIcon from './assets/chip-icon-default.svg?no-inline';
import inverseIcon from './assets/chip-icon-inverse.svg?no-inline';
import brandIcon from './assets/chip-icon-on-brand.svg?no-inline';
import warmIcon from './assets/chip-icon-warm.svg?no-inline';
import './Chip.css';

const icons = {
  default: defaultIcon,
  inverse: inverseIcon,
  accent: brandIcon,
  warm: warmIcon,
  new: brandIcon,
  overlay: brandIcon,
};

export type ChipVariant = keyof typeof icons;
export const chipVariants = Object.keys(icons) as ChipVariant[];

export type ChipProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  label: string;
  variant?: ChipVariant;
  showIcon?: boolean;
  /** Optional decorative icon in place of the 12px play icon. */
  icon?: ReactNode;
};

export function Chip({
  label,
  variant = 'default',
  icon,
  showIcon = icon != null,
  className,
  ...props
}: ChipProps) {
  return (
    <span {...props} className={className ? `pu-chip ${className}` : 'pu-chip'} data-variant={variant}>
      {showIcon && (
        <span className="pu-chip__icon" aria-hidden="true">
          {icon ?? <img src={icons[variant]} width={12} height={12} alt="" />}
        </span>
      )}
      {label}
    </span>
  );
}
