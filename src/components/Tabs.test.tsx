import { cleanup, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Tabs } from './Tabs';

const items = [
  { id: 'overview', label: 'Обзор' },
  { id: 'history', label: 'История' },
  { id: 'archive', label: 'Архив', disabled: true },
  { id: 'settings', label: 'Настройки' },
];

afterEach(cleanup);

describe('Tabs', () => {
  it('selects a tab by click', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { getByRole } = render(<Tabs items={items} defaultValue="overview" onValueChange={onValueChange} />);

    await user.click(getByRole('tab', { name: 'История' }));
    expect(getByRole('tab', { name: 'История' }).getAttribute('aria-selected')).toBe('true');
    expect(onValueChange).toHaveBeenCalledWith('history');
  });

  it('moves with arrows and skips disabled tabs', async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<Tabs items={items} defaultValue="history" />);
    const history = getByRole('tab', { name: 'История' });
    history.focus();
    await user.keyboard('{ArrowRight}');

    const settings = getByRole('tab', { name: 'Настройки' });
    expect(document.activeElement).toBe(settings);
    expect(settings.getAttribute('aria-selected')).toBe('true');
  });

  it('supports Home and End', async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<Tabs items={items} defaultValue="history" />);
    const history = getByRole('tab', { name: 'История' });
    history.focus();
    await user.keyboard('{End}');
    expect(document.activeElement).toBe(getByRole('tab', { name: 'Настройки' }));
    await user.keyboard('{Home}');
    expect(document.activeElement).toBe(getByRole('tab', { name: 'Обзор' }));
  });
});
