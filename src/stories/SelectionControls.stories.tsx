import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Checkbox, Radio, Switch } from '../components/SelectionControls';
import { SelectionControlsDocs } from './SelectionControlsDocs';

function IndeterminateDemo() {
  const [value, setValue] = useState<'mixed' | 'unchecked' | 'checked'>('mixed');

  const handleChange = () => {
    setValue(current => current === 'mixed' ? 'unchecked' : current === 'unchecked' ? 'checked' : 'unchecked');
  };

  return (
    <Checkbox
      label="Выбрать все элементы"
      helperText="Сейчас выбрана только часть списка"
      checked={value === 'checked'}
      indeterminate={value === 'mixed'}
      onChange={handleChange}
    />
  );
}

const meta = {
  id: 'selection-controls',
  title: 'Selection controls',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: SelectionControlsDocs, description: { component: 'Checkbox, Radio и Switch для выбора значений и управления настройками.' } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const CheckboxStory: Story = {
  name: 'Checkbox',
  render: () => {
    const [checked, setChecked] = useState(false);
    return <Checkbox id="checkbox-demo" label="Получать новости" helperText="Не чаще одного письма в неделю" checked={checked} onChange={e => setChecked(e.target.checked)} />;
  },
};

export const CheckboxStates: Story = {
  name: 'Checkbox · состояния',
  render: () => <div className="selection-story-grid">
    <Checkbox label="Unchecked" />
    <Checkbox label="Checked" defaultChecked />
    <Checkbox label="Indeterminate" indeterminate />
    <Checkbox label="Error" errorText="Выберите хотя бы один вариант" />
    <Checkbox label="Disabled" disabled />
    <Checkbox label="Disabled checked" disabled defaultChecked />
  </div>,
};

export const CheckboxIndeterminate: Story = {
  name: 'Checkbox · частичный выбор',
  render: () => <IndeterminateDemo />,
};

export const RadioStory: Story = {
  name: 'Radio',
  render: () => <fieldset className="selection-story-group"><legend>Тариф</legend>
    <Radio name="plan-demo" label="Базовый" helperText="Основные возможности" defaultChecked />
    <Radio name="plan-demo" label="Профессиональный" helperText="Расширенная аналитика" />
    <Radio name="plan-demo" label="Корпоративный" disabled />
  </fieldset>,
};

export const SwitchStory: Story = {
  name: 'Switch',
  render: () => <div className="selection-story-grid">
    <Switch id="switch-mail" label="Письма о новых входах" defaultChecked />
    <Switch id="switch-product" label="Новости продукта" helperText="Можно отключить в любой момент" />
    <Switch label="Недоступная настройка" disabled />
    <Switch label="Ошибка синхронизации" errorText="Повторите попытку" />
  </div>,
};
