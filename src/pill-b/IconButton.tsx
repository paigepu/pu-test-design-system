import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import search from './assets/icon-button-search.svg?no-inline';
import './pill-b.css';

export type IconButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'children'> & {
  label: string;
  variant?: 'filled' | 'ghost';
  icon?: ReactNode;
};

export function IconButton({
  label,
  variant = 'filled',
  icon = <img src={search} width={16} height={16} alt="" />,
  type = 'button',
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={className ? `pu-icon-button ${className}` : 'pu-icon-button'}
      data-variant={variant}
      aria-label={label}
    >
      <span className="pu-icon-button__icon" aria-hidden="true">{icon}</span>
    </button>
  );
}
