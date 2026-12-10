import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Dropdown } from './Dropdown';

const options = [{ value: 'one', label: 'Первый' }, { value: 'two', label: 'Второй' }];
afterEach(cleanup);

describe('Dropdown', () => {
  it('connects label, helper text and select', () => {
    render(<Dropdown label="Вариант" helperText="Выберите один" options={options} />);
    const trigger = screen.getByRole('combobox', { name: 'Вариант' });
    expect(trigger.getAttribute('aria-describedby')).toBeTruthy();
    expect(screen.getByText('Выберите один')).toBeTruthy();
  });

  it('changes value', () => {
    const onValueChange = vi.fn();
    render(<Dropdown label="Вариант" options={options} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole('combobox', { name: 'Вариант' }));
    fireEvent.click(screen.getByRole('option', { name: 'Второй' }));
    expect(onValueChange).toHaveBeenCalledWith('two');
  });

  it('marks errors accessibly', () => {
    render(<Dropdown label="Вариант" options={options} errorText="Выберите значение" />);
    expect(screen.getByRole('combobox', { name: 'Вариант' }).getAttribute('aria-invalid')).toBe('true');
  });

  it('opens and selects with the keyboard', () => {
    render(<Dropdown label="Вариант" options={options} />);
    const trigger = screen.getByRole('combobox', { name: 'Вариант' });
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(trigger.textContent).toContain('Второй');
  });
});
