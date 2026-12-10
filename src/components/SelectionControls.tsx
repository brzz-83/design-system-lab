import { useEffect, useId, useRef, type InputHTMLAttributes } from 'react';
import { Icon } from './Icon';
import './selection-controls.css';

type SharedProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> & {
  label: string;
  helperText?: string;
  errorText?: string;
};

function FieldText({ label, helperText, errorText }: Pick<SharedProps, 'label' | 'helperText' | 'errorText'>) {
  return (
    <span className="selection__content">
      <span className="selection__label">{label}</span>
      {(errorText || helperText) && <span className="selection__helper">{errorText || helperText}</span>}
    </span>
  );
}

export type CheckboxProps = SharedProps & { indeterminate?: boolean };

export function Checkbox({ label, helperText, errorText, indeterminate = false, className = '', ...props }: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const messageId = `${useId()}-message`;
  useEffect(() => { if (inputRef.current) inputRef.current.indeterminate = indeterminate; }, [indeterminate]);

  return (
    <label className={`selection selection--checkbox ${className}`} data-error={Boolean(errorText)} data-indeterminate={indeterminate}>
      <input ref={inputRef} className="selection__input" type="checkbox" aria-describedby={errorText || helperText ? messageId : undefined} {...props} />
      <span className="selection__control" aria-hidden="true">
        <Icon className="selection__mark selection__mark--check" name="check" size={16} />
        <Icon className="selection__mark selection__mark--minus" name="minus" size={16} />
      </span>
      <FieldText label={label} helperText={helperText} errorText={errorText} />
      {(errorText || helperText) && <span className="selection__sr-only" id={messageId}>{errorText || helperText}</span>}
    </label>
  );
}

export type RadioProps = SharedProps;

export function Radio({ label, helperText, errorText, className = '', ...props }: RadioProps) {
  const messageId = `${useId()}-message`;
  return (
    <label className={`selection selection--radio ${className}`} data-error={Boolean(errorText)}>
      <input className="selection__input" type="radio" aria-describedby={errorText || helperText ? messageId : undefined} {...props} />
      <span className="selection__control" aria-hidden="true"><span className="selection__dot" /></span>
      <FieldText label={label} helperText={helperText} errorText={errorText} />
      {(errorText || helperText) && <span className="selection__sr-only" id={messageId}>{errorText || helperText}</span>}
    </label>
  );
}

export type SwitchProps = SharedProps;

export function Switch({ label, helperText, errorText, className = '', ...props }: SwitchProps) {
  const messageId = `${useId()}-message`;
  return (
    <label className={`selection selection--switch ${className}`} data-error={Boolean(errorText)}>
      <input className="selection__input" type="checkbox" role="switch" aria-describedby={errorText || helperText ? messageId : undefined} {...props} />
      <span className="selection__control" aria-hidden="true"><span className="selection__thumb" /></span>
      <FieldText label={label} helperText={helperText} errorText={errorText} />
      {(errorText || helperText) && <span className="selection__sr-only" id={messageId}>{errorText || helperText}</span>}
    </label>
  );
}
