import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Tabs, type TabItem } from '../components/Tabs';
import { TabsDocs } from './TabsDocs';

const basicItems: TabItem[] = [
  { id: 'overview', label: 'Обзор' },
  { id: 'activity', label: 'Активность' },
  { id: 'settings', label: 'Настройки' },
  { id: 'archive', label: 'Архив', disabled: true },
];

const iconItems: TabItem[] = [
  { id: 'overview', label: 'Обзор', icon: 'home' },
  { id: 'activity', label: 'Активность', icon: 'calendar' },
  { id: 'settings', label: 'Настройки', icon: 'settings' },
];

const meta = {
  id: 'tabs',
  title: 'Табы',
  component: Tabs,
  tags: ['autodocs'],
  args: { items: basicItems, level: 1, defaultValue: 'overview', label: 'Разделы профиля', onValueChange: fn() },
  argTypes: {
    level: { control: 'inline-radio', options: [1, 2], description: '1 — крупные разделы, 2 — локальные представления.' },
    items: { control: 'object', description: 'Подписи, идентификаторы, иконки и disabled-состояние.' },
    defaultValue: { control: 'text', description: 'Начальная активная вкладка для неконтролируемого режима.' },
    value: { control: false, description: 'Активная вкладка в контролируемом режиме.' },
    label: { control: 'text', description: 'Доступное имя группы вкладок.' },
    onValueChange: { control: false },
  },
  parameters: {
    layout: 'padded',
    docs: { page: TabsDocs, description: { component: 'Два уровня вкладок для переключения соседних разделов или представлений без смены контекста.' } },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };
export const LevelOne: Story = { name: 'Первый уровень' };
export const LevelTwo: Story = { name: 'Второй уровень', args: { level: 2 } };
export const WithIcons: Story = { name: 'С иконками', args: { items: iconItems } };

export const States: Story = {
  name: 'Состояния',
  render: () => (
    <div className="tabs-state-grid">
      {[1, 2].map(level => (
        <section key={level}>
          <h3>Level {level}</h3>
          <Tabs level={level as 1 | 2} items={basicItems} defaultValue="activity" label={`Табы уровня ${level}`} />
        </section>
      ))}
    </div>
  ),
  parameters: { controls: { disable: true } },
};
