import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { Icon, iconNames, type IconName, type IconSize } from '../components/Icon';
import { IconDocs } from './IconDocs';

const sizes: IconSize[] = [16, 20, 24];

const meta = {
  id: 'icon',
  title: 'Иконки',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'search', size: 24 },
  argTypes: {
    name: { control: 'select', options: iconNames, description: 'Имя иконки.' },
    size: { control: 'inline-radio', options: sizes, description: 'Размер в пикселях.' },
    label: { control: 'text', description: 'Доступное имя для смысловой иконки.' },
    color: { control: 'color', description: 'Обычно наследуется через currentColor.' },
    strokeWidth: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: { page: IconDocs, description: { component: 'Единая библиотека Lucide для интерфейса. Иконки доступны в React и Figma под одинаковыми именами.' } },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };

function Library() {
  const [query, setQuery] = useState('');
  const [size, setSize] = useState<IconSize>(24);
  const filtered = useMemo(() => iconNames.filter(name => name.includes(query.trim().toLowerCase())), [query]);

  async function copyName(name: IconName) {
    await navigator.clipboard?.writeText(name);
  }

  return (
    <div className="icon-library">
      <div className="icon-library__toolbar">
        <label>Поиск<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Например, user или alert" /></label>
        <label>Размер<select value={size} onChange={event => setSize(Number(event.target.value) as IconSize)}>{sizes.map(item => <option key={item} value={item}>{item} px</option>)}</select></label>
      </div>
      <p className="catalog-label">Нажмите карточку, чтобы скопировать имя.</p>
      <div className="icon-grid">
        {filtered.map(name => (
          <button className="icon-card" type="button" key={name} onClick={() => copyName(name)} title={`Скопировать ${name}`}>
            <Icon name={name} size={size} />
            <span>{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export const Catalog: Story = { name: 'Библиотека', render: () => <Library />, parameters: { layout: 'padded', controls: { disable: true } } };

export const Sizes: Story = {
  name: 'Размеры',
  render: args => <div className="icon-size-row">{sizes.map(size => <div className="catalog-example" key={size}><span className="catalog-label">{size} px</span><Icon {...args} size={size} /></div>)}</div>,
  parameters: { controls: { exclude: ['size'] } },
};

export const Accessibility: Story = {
  name: 'Доступность',
  render: () => <div className="icon-a11y-example"><Icon name="info" size={20} /><span>Декоративная рядом с текстом</span><Icon name="download" size={20} label="Скачать файл" /></div>,
  parameters: { controls: { disable: true } },
};
