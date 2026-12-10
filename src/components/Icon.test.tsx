import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon, iconNames } from './Icon';

describe('Icon', () => {
  it('renders the complete library', () => {
    const { container } = render(<>{iconNames.map((name) => <Icon key={name} name={name} />)}</>);
    expect(container.querySelectorAll('svg')).toHaveLength(iconNames.length);
  });

  it('is decorative by default', () => {
    const { container } = render(<Icon name="search" />);
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('can expose an accessible name', () => {
    render(<Icon name="search" label="Поиск" />);
    expect(screen.getByRole('img', { name: 'Поиск' })).toBeTruthy();
  });
});
