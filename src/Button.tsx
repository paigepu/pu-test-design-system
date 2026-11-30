import type { ComponentPropsWithoutRef } from 'react';
import '@fontsource/roboto/latin-500.css';
import '@fontsource/roboto/latin-700.css';
import './colors.css';
import './Button.css';

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  /** The visual role of the action. */
  variant?: 'primary' | 'secondary';
  /** The button size from the design system. */
  size?: 'md' | 'sm' | 'xs';
  /** Displays the pending indicator and blocks activation while work is in progress. */
  pending?: boolean;
};

export function Button({
  type = 'button',
  size = 'md',
  variant = 'primary',
  pending = false,
  disabled,
  className,
  children,
  onClick,
  'aria-busy': ariaBusy,
  'aria-disabled': ariaDisabled,
  ...props
}: ButtonProps) {
  const isPending = pending && !disabled;

  return (
    <button
      {...props}
      type={type}
      className={className ? `cg-button ${className}` : 'cg-button'}
      data-size={size}
      data-variant={variant}
      data-pending={isPending || undefined}
      disabled={disabled}
      aria-busy={isPending || ariaBusy}
      aria-disabled={isPending || ariaDisabled}
      onClick={(event) => {
        if (isPending) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }

        onClick?.(event);
      }}
    >
      {isPending && <span className="cg-button__pending" aria-hidden="true">···</span>}
      {children}
    </button>
  );
}
