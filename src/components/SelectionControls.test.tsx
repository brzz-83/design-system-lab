import { cleanup, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { Checkbox, Radio, Switch } from './SelectionControls';

afterEach(cleanup);

describe('Selection controls', () => {
  it('toggles checkbox with click and Space', async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<Checkbox id="terms" label="Принять условия" />);
    const checkbox = getByRole('checkbox');
    await user.click(checkbox);
    expect((checkbox as HTMLInputElement).checked).toBe(true);
    checkbox.focus();
    await user.keyboard(' ');
    expect((checkbox as HTMLInputElement).checked).toBe(false);
  });

  it('sets native indeterminate state', () => {
    const { getByRole } = render(<Checkbox id="partial" label="Выбрано частично" indeterminate />);
    expect((getByRole('checkbox') as HTMLInputElement).indeterminate).toBe(true);
  });

  it('selects one radio in a named group', async () => {
    const user = userEvent.setup();
    const { getAllByRole } = render(<><Radio name="plan" label="Базовый" /><Radio name="plan" label="Профессиональный" /></>);
    const radios = getAllByRole('radio') as HTMLInputElement[];
    await user.click(radios[0]);
    await user.click(radios[1]);
    expect(radios[0].checked).toBe(false);
    expect(radios[1].checked).toBe(true);
  });

  it('exposes switch semantics', async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<Switch id="notifications" label="Уведомления" />);
    const control = getByRole('switch') as HTMLInputElement;
    await user.click(control);
    expect(control.checked).toBe(true);
  });

  it('keeps disabled controls unchanged', async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<Checkbox label="Недоступно" disabled />);
    const checkbox = getByRole('checkbox') as HTMLInputElement;
    await user.click(checkbox);
    expect(checkbox.checked).toBe(false);
  });
});
