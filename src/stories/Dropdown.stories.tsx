import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from '../components/Dropdown';
import { DropdownDocs } from './DropdownDocs';

const options = [
  { value: 'design', label: 'Дизайн' },
  { value: 'research', label: 'Исследования' },
  { value: 'development', label: 'Разработка' },
  { value: 'archive', label: 'Архив', disabled: true },
];

const meta = {
  id: 'dropdown',
  title: 'Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  args: { label: 'Направление', options, helperText: 'Можно выбрать один вариант', showLeftIcon: false },
  parameters: { layout: 'padded', docs: { page: DropdownDocs, description: { component: 'Выбор одного значения из списка в размерах S, M и L.' } } },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Filled: Story = { args: { defaultValue: 'design' } };
export const WithLeftIcon: Story = { name: 'С левой иконкой', args: { showLeftIcon: true, defaultValue: 'research' } };
export const Open: Story = { name: 'Открытый список', args: { defaultOpen: true } };
export const Error: Story = { args: { errorText: 'Выберите направление', helperText: undefined } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'research' } };
export const Sizes: Story = { render: () => <div className="selection-story-grid"><Dropdown label="Размер S" size="s" options={options} /><Dropdown label="Размер M" size="m" options={options} /><Dropdown label="Размер L" size="l" options={options} /></div> };
