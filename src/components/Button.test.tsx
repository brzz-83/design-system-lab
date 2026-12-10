import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

afterEach(cleanup);

describe('Button', () => {
  it('activates with mouse, Enter and Space', async () => {
    const click = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={click}>Сохранить</Button>);
    const button = screen.getByRole('button', { name: 'Сохранить' });
    await user.click(button);
    expect(click).toHaveBeenCalledTimes(1);
    await user.keyboard('{Enter}');
    expect(click).toHaveBeenCalledTimes(2);
    await user.keyboard(' ');
    expect(click).toHaveBeenCalledTimes(3);
  });

  it('disabled does not fire and is skipped by Tab', async () => {
    const click = vi.fn();
    const user = userEvent.setup();
    render(<><Button disabled onClick={click}>Удалить</Button><Button>Далее</Button></>);
    await user.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(click).not.toHaveBeenCalled();
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Далее' }));
  });

  it('does not submit a form unless explicitly requested', async () => {
    const submit = vi.fn(event => event.preventDefault());
    const user = userEvent.setup();
    render(<form onSubmit={submit}><Button>Действие</Button><Button type="submit">Отправить</Button></form>);
    await user.click(screen.getByRole('button', { name: 'Действие' }));
    expect(submit).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Отправить' }));
    expect(submit).toHaveBeenCalledTimes(1);
  });

  it('renders optional icons at the size of the button', () => {
    const { container } = render(<Button size="m" leftIcon="plus" rightIcon="chevron-right">Добавить</Button>);
    const icons = container.querySelectorAll('svg');
    expect(icons).toHaveLength(2);
    expect(icons[0].getAttribute('width')).toBe('20');
    expect(icons[1].getAttribute('width')).toBe('20');
    expect(container.querySelector('.button__label')?.textContent).toBe('Добавить');
  });
});
