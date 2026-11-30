import { useId, type ComponentPropsWithoutRef } from 'react';
import mail from './assets/text-field-leading.svg?no-inline';
import search from './assets/search-field-leading.svg?no-inline';
import './pill-b.css';

type FieldInputProps = Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'children'>;

export type TextFieldProps = FieldInputProps & {
  label: string;
  hint?: string;
  error?: string;
  showLabel?: boolean;
  showLeadingIcon?: boolean;
};

export function TextField({
  id,
  label,
  hint,
  error,
  showLabel = true,
  showLeadingIcon = false,
  className,
  disabled,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const message = error || hint;
  const messageId = message ? `${inputId}-message` : undefined;

  return (
    <div className={className ? `pu-text-field ${className}` : 'pu-text-field'} data-disabled={disabled || undefined} data-error={Boolean(error) || undefined}>
      <label htmlFor={inputId} className={showLabel ? 'pu-text-field__label' : 'pu-visually-hidden'}>{label}</label>
      <div className="pu-field-control">
        {showLeadingIcon && <img src={mail} width={16} height={16} alt="" />}
        <input
          {...props}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : invalid}
          aria-describedby={[describedBy, messageId].filter(Boolean).join(' ') || undefined}
        />
      </div>
      {message && <p id={messageId} className="pu-text-field__message">{message}</p>}
    </div>
  );
}

export type SearchFieldProps = Omit<FieldInputProps, 'type'> & { label?: string };

export function SearchField({ label = 'Search', placeholder = 'Search', className, ...props }: SearchFieldProps) {
  return (
    <div className={className ? `pu-field-control pu-search-field ${className}` : 'pu-field-control pu-search-field'}>
      <img src={search} width={16} height={16} alt="" />
      <input {...props} type="search" aria-label={label} placeholder={placeholder} />
    </div>
  );
}
