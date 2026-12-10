import { useId, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon } from './Icon';
import './text-field.css';

export type TextFieldSize = 's' | 'm' | 'l';
export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange'> & {
  label: string;
  size?: TextFieldSize;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  clearable?: boolean;
  showLeftIcon?: boolean;
  showRightIcon?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onClear?: () => void;
};

export function TextField({
  label, size = 'm', value, defaultValue = '', onValueChange,
  helperText, error = false, errorText = 'Проверьте введённое значение',
  clearable = true, showLeftIcon = false, showRightIcon = true,
  leftIcon = <Icon name="mail" />, rightIcon, onClear,
  id, className = '', disabled = false, readOnly = false, required = false,
  'aria-describedby': describedBy, 'aria-invalid': ariaInvalid,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? `field-${generatedId}`;
  const messageId = `${inputId}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value ?? internalValue;
  const invalid = error || ariaInvalid === true || ariaInvalid === 'true';
  const message = invalid ? errorText : helperText;
  const description = [describedBy, message ? messageId : undefined].filter(Boolean).join(' ') || undefined;
  const canClear = clearable && currentValue.length > 0 && !disabled && !readOnly;

  function update(next: string) {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  }

  function clear() {
    update('');
    onClear?.();
    inputRef.current?.focus();
  }

  return (
    <div className={`text-field ${className}`} data-size={size} data-error={invalid || undefined} data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
      <label className="text-field__label" htmlFor={inputId}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="text-field__body">
        <div className="text-field__control">
          {showLeftIcon && leftIcon && <span className="text-field__icon" aria-hidden="true">{leftIcon}</span>}
          <input
            {...inputProps}
            ref={inputRef}
            id={inputId}
            className="text-field__input"
            value={currentValue}
            onChange={event => update(event.target.value)}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-invalid={invalid || undefined}
            aria-describedby={description}
          />
          {showRightIcon && (rightIcon ? (
            <span className="text-field__icon" aria-hidden="true">{rightIcon}</span>
          ) : canClear ? (
            <button className="text-field__clear" type="button" aria-label={`Очистить поле «${label}»`} onPointerDown={event => event.preventDefault()} onClick={clear}>
              <Icon name="close" />
            </button>
          ) : null)}
        </div>
        {message && <p className="text-field__message" id={messageId} aria-live={invalid ? 'polite' : undefined}>{message}</p>}
      </div>
    </div>
  );
}
