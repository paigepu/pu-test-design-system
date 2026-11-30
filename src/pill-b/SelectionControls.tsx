import { useId, type ComponentPropsWithoutRef } from 'react';
import './pill-b.css';

type SelectionProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'> & {
  label: string;
};

export type CheckboxProps = SelectionProps & { hint?: string };

export function Checkbox({ label, hint, className, 'aria-describedby': describedBy, ...props }: CheckboxProps) {
  const generatedId = useId();
  const baseId = props.id ?? generatedId;
  const labelId = `${baseId}-label`;
  const hintId = hint ? `${baseId}-hint` : undefined;

  return (
    <label className={className ? `pu-selection pu-checkbox ${className}` : 'pu-selection pu-checkbox'}>
      <input
        {...props}
        type="checkbox"
        className="pu-visually-hidden"
        aria-labelledby={props['aria-labelledby'] ?? (props['aria-label'] ? undefined : labelId)}
        aria-describedby={[describedBy, hintId].filter(Boolean).join(' ') || undefined}
      />
      <span className="pu-checkbox__box" aria-hidden="true" />
      <span>
        <span id={labelId} className="pu-selection__label">{label}</span>
        {hint && <span id={hintId} className="pu-checkbox__hint">{hint}</span>}
      </span>
    </label>
  );
}

export type SwitchProps = SelectionProps;

export function Switch({ label, className, ...props }: SwitchProps) {
  return (
    <label className={className ? `pu-selection pu-switch ${className}` : 'pu-selection pu-switch'}>
      <input {...props} type="checkbox" role="switch" className="pu-visually-hidden" />
      <span className="pu-switch__track" aria-hidden="true" />
      <span className="pu-selection__label">{label}</span>
    </label>
  );
}
