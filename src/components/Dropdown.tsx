import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from './Icon';
import './dropdown.css';

export type DropdownSize = 's' | 'm' | 'l';
export type DropdownOption = { value: string; label: string; disabled?: boolean };
export type DropdownProps = {
  label: string; options: DropdownOption[]; size?: DropdownSize; placeholder?: string;
  helperText?: string; errorText?: string; value?: string; defaultValue?: string;
  onValueChange?: (value: string) => void; disabled?: boolean; required?: boolean;
  name?: string; id?: string; className?: string; showLeftIcon?: boolean;
  leftIcon?: ReactNode; defaultOpen?: boolean;
};

export function Dropdown({
  label, options, size = 'm', placeholder = 'Выберите значение', helperText,
  errorText, value, defaultValue = '', onValueChange, disabled = false, required = false,
  name, id, className = '', showLeftIcon = false, leftIcon = <Icon name="mail" />,
  defaultOpen = false,
}: DropdownProps) {
  const generatedId = useId();
  const triggerId = id ?? `dropdown-${generatedId}`;
  const listboxId = `${triggerId}-listbox`;
  const messageId = `${triggerId}-message`;
  const rootRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const controlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [open, setOpen] = useState(defaultOpen);
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, options.findIndex(option => option.value === (value ?? defaultValue))));
  const selectedValue = controlled ? value : internalValue;
  const selected = options.find(option => option.value === selectedValue);
  const message = errorText || helperText;

  useEffect(() => {
    const close = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);
  useEffect(() => {
    const option = optionRefs.current[activeIndex];
    if (open && typeof option?.scrollIntoView === 'function') option.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const enabledIndexes = options.map((option, index) => option.disabled ? -1 : index).filter(index => index >= 0);
  function move(direction: 1 | -1) {
    const position = enabledIndexes.indexOf(activeIndex);
    setActiveIndex(position < 0 ? enabledIndexes[0] : enabledIndexes[(position + direction + enabledIndexes.length) % enabledIndexes.length]);
  }
  function choose(option: DropdownOption, index: number) {
    if (option.disabled) return;
    if (!controlled) setInternalValue(option.value);
    onValueChange?.(option.value); setActiveIndex(index); setOpen(false);
  }
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault(); if (!open) setOpen(true); else move(event.key === 'ArrowDown' ? 1 : -1);
    } else if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault(); choose(options[activeIndex], activeIndex);
    } else if (event.key === 'Escape') {
      event.preventDefault(); setOpen(false);
    } else if (event.key === 'Home' && open) {
      event.preventDefault(); setActiveIndex(enabledIndexes[0]);
    } else if (event.key === 'End' && open) {
      event.preventDefault(); setActiveIndex(enabledIndexes.at(-1) ?? 0);
    }
  }

  return (
    <div ref={rootRef} className={`dropdown ${className}`} data-size={size} data-error={Boolean(errorText) || undefined} data-empty={!selected || undefined} data-disabled={disabled || undefined} data-open={open || undefined}>
      <label className="dropdown__label" id={`${triggerId}-label`}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <div className="dropdown__body">
        <button id={triggerId} className="dropdown__control" type="button" disabled={disabled} role="combobox"
          aria-haspopup="listbox" aria-expanded={open} aria-controls={listboxId}
          aria-labelledby={`${triggerId}-label ${triggerId}`} aria-describedby={message ? messageId : undefined}
          aria-invalid={errorText ? true : undefined} onClick={() => setOpen(current => !current)} onKeyDown={handleKeyDown}>
          {showLeftIcon && <span className="dropdown__left-icon" aria-hidden="true">{leftIcon}</span>}
          <span className="dropdown__value">{selected?.label ?? placeholder}</span>
          <Icon className="dropdown__chevron" name="chevron-down" aria-hidden="true" />
        </button>
        {open && <ul className="dropdown__menu" id={listboxId} role="listbox" aria-labelledby={`${triggerId}-label`}>
          {options.map((option, index) => {
            const isSelected = option.value === selectedValue;
            return <li key={option.value} ref={node => { optionRefs.current[index] = node; }} className="dropdown__option"
              role="option" aria-selected={isSelected} aria-disabled={option.disabled || undefined}
              data-active={index === activeIndex || undefined} data-disabled={option.disabled || undefined}
              onPointerMove={() => !option.disabled && setActiveIndex(index)} onClick={() => choose(option, index)}>
              <span>{option.label}</span>{isSelected && <Icon name="check" aria-hidden="true" />}
            </li>;
          })}
        </ul>}
        {message && <p className="dropdown__message" id={messageId}>{message}</p>}
      </div>
      {name && <input type="hidden" name={name} value={selectedValue} required={required} />}
    </div>
  );
}
