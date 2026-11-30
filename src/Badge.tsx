import type { ComponentPropsWithoutRef } from 'react';
import './Badge.css';

export type BadgeProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  label: string;
};

export function Badge({ label, className, ...props }: BadgeProps) {
  return (
    <span {...props} className={className ? `pu-badge ${className}` : 'pu-badge'}>
      <span className="pu-badge__label">{label}</span>
    </span>
  );
}
