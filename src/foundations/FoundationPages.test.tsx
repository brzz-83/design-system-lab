import { afterEach, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TypographyPage } from './TypographyPage';
import { PalettePage } from './PalettePage';

afterEach(cleanup);

it('lets the designer preview custom text across typography styles', async () => {
  const user = userEvent.setup();
  render(<TypographyPage />);
  await user.type(screen.getByRole('textbox', { name: 'Свой текст' }), 'Проверка шрифта');
  expect(screen.getAllByText('Проверка шрифта')).toHaveLength(14);
  await user.selectOptions(screen.getByRole('combobox', { name: 'Цвет текста' }), 'secondary');
  expect(screen.getAllByText('Проверка шрифта')[0].style.color).toBe('var(--color-text-secondary)');
});

it('filters the palette and recalculates a chosen contrast pair', async () => {
  const user = userEvent.setup();
  render(<PalettePage />);
  expect(screen.getAllByRole('button', { name: /Скопировать/ })).toHaveLength(57);
  await user.type(screen.getByRole('searchbox', { name: 'Поиск токена' }), 'purple/100');
  expect(screen.getAllByRole('button', { name: /Скопировать/ })).toHaveLength(1);
  await user.selectOptions(screen.getByRole('combobox', { name: 'Текст' }), 'base/white');
  await user.selectOptions(screen.getByRole('combobox', { name: 'Фон' }), 'base/white');
  expect(screen.getByText('1.00:1')).toBeTruthy();
  expect(screen.getByText(/Не проходит AA/)).toBeTruthy();
});

// Storybook Docs applies its paragraph styles unless a custom page opts out.
it('keeps typography specimens outside Storybook Docs paragraph styling', () => {
  const { container } = render(<div className="sbdocs"><TypographyPage /></div>);
  const samples = container.querySelectorAll('.type-sample');
  expect(samples).toHaveLength(14);
  for (const sample of samples) {
    expect(sample.matches('.sbdocs :where(p:not(.sb-anchor, .sb-unstyled, .sb-unstyled p))')).toBe(false);
  }
});

it('uses three top-level documentation sections without inline navigation', () => {
  const { container } = render(<PalettePage />);
  expect([...container.querySelectorAll('h2')].map(h => h.textContent)).toEqual(['Оттенки', 'Семантика', 'Контраст']);
  expect(screen.queryByRole('navigation', { name: 'Разделы палитры' })).toBeNull();
});

it('shows only the selected palette section in a sidebar story', () => {
  const { rerender } = render(<PalettePage section="primitives" />);
  expect(screen.getAllByRole('button', { name: /Скопировать/ })).toHaveLength(57);
  expect(screen.queryByRole('table')).toBeNull();
  rerender(<PalettePage section="semantics" />);
  expect(screen.getByRole('table')).toBeTruthy();
  expect(screen.queryByRole('button', { name: /Скопировать/ })).toBeNull();
  rerender(<PalettePage section="contrast" />);
  expect(screen.getByRole('combobox', { name: 'Текст' })).toBeTruthy();
  expect(screen.queryByRole('table')).toBeNull();
  expect(screen.queryByRole('searchbox')).toBeNull();
});
