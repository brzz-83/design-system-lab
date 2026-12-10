import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TextField } from './TextField';

afterEach(cleanup);

describe('TextField', () => {
  it('accepts input, clears it and restores focus', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const clear = vi.fn();
    render(<TextField label="Почта" onValueChange={change} onClear={clear} />);
    const input = screen.getByRole('textbox', { name: 'Почта' }) as HTMLInputElement;
    expect(screen.queryByRole('button')).toBeNull();
    await user.type(input, 'alex@example.com');
    expect(input.value).toBe('alex@example.com');
    expect(change).toHaveBeenLastCalledWith('alex@example.com');
    await user.click(screen.getByRole('button', { name: 'Очистить поле «Почта»' }));
    expect(input.value).toBe('');
    expect(change).toHaveBeenLastCalledWith('');
    expect(clear).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(input);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('supports controlled values and keyboard clearing', async () => {
    function Form() {
      const [value, setValue] = useState('Текст');
      return <TextField label="Имя" value={value} onValueChange={setValue} />;
    }
    const user = userEvent.setup();
    render(<Form />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    await user.tab();
    expect(document.activeElement).toBe(input);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button'));
    await user.keyboard('{Enter}');
    expect(input.value).toBe('');
    expect(document.activeElement).toBe(input);
  });

  it('disabled is skipped by Tab and read-only remains focusable without editing', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(<><TextField label="Отключено" disabled defaultValue="A" onValueChange={change} /><TextField label="Только чтение" readOnly defaultValue="B" onValueChange={change} /></>);
    await user.tab();
    const readonly = screen.getByRole('textbox', { name: 'Только чтение' }) as HTMLInputElement;
    expect(document.activeElement).toBe(readonly);
    await user.type(readonly, 'Новый текст');
    expect(readonly.value).toBe('B');
    expect(change).not.toHaveBeenCalled();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('associates errors with the input and replaces the helper message', () => {
    const { rerender } = render(<TextField label="Почта" helperText="Подсказка" aria-describedby="external" />);
    const input = screen.getByRole('textbox');
    const helper = screen.getByText('Подсказка');
    expect(input.getAttribute('aria-describedby')).toBe(`external ${helper.id}`);
    rerender(<TextField label="Почта" helperText="Подсказка" error errorText="Неверный адрес" aria-describedby="external" />);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(screen.queryByText('Подсказка')).toBeNull();
    expect(input.getAttribute('aria-describedby')).toContain(screen.getByText('Неверный адрес').id);
  });

  it('generates unique labels and message IDs for multiple instances', async () => {
    render(<><TextField label="Первое" helperText="A" /><TextField label="Второе" helperText="B" /></>);
    const first = screen.getByLabelText('Первое') as HTMLInputElement;
    const second = screen.getByLabelText('Второе') as HTMLInputElement;
    expect(first.id).not.toBe(second.id);
    expect(first.getAttribute('aria-describedby')).not.toBe(second.getAttribute('aria-describedby'));
  });

  it('clear does not submit a surrounding form and forwards native input attributes', async () => {
    const submit = vi.fn(event => event.preventDefault());
    const user = userEvent.setup();
    render(<form onSubmit={submit}><TextField id="email" label="Почта" name="email" type="email" required autoComplete="email" defaultValue="alex@example.com" /></form>);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.type).toBe('email');
    expect(input.required).toBe(true);
    expect(input.name).toBe('email');
    expect(input.autocomplete).toBe('email');
    await user.click(screen.getByRole('button'));
    expect(submit).not.toHaveBeenCalled();
  });

  it('respects icon visibility and a custom right slot without creating an action', () => {
    const { rerender } = render(<TextField label="Поиск" defaultValue="Текст" showRightIcon={false} showLeftIcon leftIcon={<span data-testid="left">L</span>} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByTestId('left')).toBeTruthy();
    rerender(<TextField label="Поиск" defaultValue="Текст" rightIcon={<span data-testid="right">R</span>} />);
    expect(screen.queryByTestId('left')).toBeNull();
    expect(screen.getByTestId('right')).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
