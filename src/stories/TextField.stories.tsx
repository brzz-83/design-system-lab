import { useState, type FormEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TextField, type TextFieldProps, type TextFieldSize } from '../components/TextField';
import { Icon } from '../components/Icon';
import { Button } from '../components/Button';
import { TextFieldDocs } from './TextFieldDocs';

const meta = {
  id: 'text-field', title: 'Текстовое поле', component: TextField, tags: ['autodocs'],
  args: {
    label: 'Электронная почта', placeholder: 'Введите почту', helperText: 'Используем для уведомлений',
    value: '', size: 'm', disabled: false, readOnly: false, required: false,
    error: false, errorText: 'Введите корректный адрес почты', clearable: true,
    showLeftIcon: false, showRightIcon: true, leftIcon: undefined, rightIcon: undefined,
    onValueChange: fn(), onClear: fn(),
  },
  argTypes: {
    label: { control: 'text', description: 'Постоянная подпись поля.' },
    value: { control: 'text', description: 'Текущее значение. Для controlled-поля обновляйте его через onValueChange.' },
    placeholder: { control: 'text', description: 'Подсказка внутри пустого поля.' },
    helperText: { control: 'text', description: 'Пояснение под полем.' },
    size: { control: 'inline-radio', options: ['s', 'm', 'l'], description: 'Высота контрола: 32 / 40 / 48 px.' },
    disabled: { control: 'boolean', description: 'Полностью отключает взаимодействие.' },
    readOnly: { control: 'boolean', description: 'Запрещает изменение, разрешает выделение и фокус.' },
    required: { control: 'boolean', description: 'Обязательное поле.' },
    error: { control: 'boolean', description: 'Ошибка и красная рамка.' },
    errorText: { control: 'text', description: 'Сообщение об ошибке вместо пояснения.' },
    clearable: { control: 'boolean', description: 'Крестик очистки при непустом значении.' },
    showLeftIcon: { control: 'boolean', description: 'Видимость левого слота.' },
    showRightIcon: { control: 'boolean', description: 'Видимость правого слота, включая очистку.' },
    leftIcon: { options: ['mail', 'search', 'close'], mapping: { mail: <Icon name="mail" />, search: <Icon name="search" />, close: <Icon name="close" /> }, control: 'select', description: 'Компонент иконки слева. Без значения используется конверт.' },
    rightIcon: { options: ['clear', 'mail', 'search'], mapping: { clear: undefined, mail: <Icon name="mail" />, search: <Icon name="search" /> }, control: 'select', description: 'clear — интерактивный крестик. Другие иконки декоративные.' },
    onValueChange: { control: false, description: 'Получает новую строку при вводе и очистке.' },
    onClear: { control: false, description: 'Событие очистки поля.' },
    defaultValue: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<TextFieldProps>();
    return <TextField {...args} onValueChange={value => { args.onValueChange?.(value); updateArgs({ value }); }} />;
  },
  parameters: {
    docs: { page: TextFieldDocs, description: { component: 'Однострочное поле ввода с постоянной подписью, пояснением, ошибкой и слотами иконок. Соответствует Text Field в Figma.' } },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;
const sizes: TextFieldSize[] = ['s', 'm', 'l'];

export const Playground: Story = { name: 'Настройка' };

export const Sizes: Story = {
  name: 'Размеры',
  render: args => <div className="field-examples">{sizes.map(size => (
    <div className="catalog-example" key={size}>
      <span className="catalog-label">{size.toUpperCase()} · {{ s: 32, m: 40, l: 48 }[size]} px</span>
      <TextField {...args} size={size} value={undefined} defaultValue="" />
    </div>
  ))}</div>,
  parameters: { controls: { exclude: ['size', 'value'] } },
};

const stateExamples = [
  { name: 'Default', value: '' },
  { name: 'Focused', value: '', focused: true },
  { name: 'Typing', value: 'alex', focused: true },
  { name: 'Filled', value: 'alex@example.com' },
  { name: 'Error', value: 'alex@', error: true },
  { name: 'Disabled', value: '', disabled: true },
  { name: 'Read-only', value: 'alex@example.com', readOnly: true },
];

export const States: Story = {
  name: 'Состояния',
  render: args => <div className="catalog-table-scroll"><table className="field-state-table">
    <caption>Состояния во всех размерах</caption>
    <thead><tr><th scope="col">Состояние</th>{sizes.map(size => <th scope="col" key={size}>{size.toUpperCase()}</th>)}</tr></thead>
    <tbody>{stateExamples.map(state => <tr key={state.name}>
      <th scope="row">{state.name}</th>
      {sizes.map(size => <td key={size}><div className="field-state-sample" data-preview-focused={state.focused || undefined}>
        <TextField {...args} size={size} value={undefined} defaultValue={state.value} disabled={!!state.disabled} readOnly={!!state.readOnly} error={!!state.error} helperText={state.readOnly ? 'Поле доступно только для чтения' : args.helperText} />
      </div></td>)}
    </tr>)}</tbody>
  </table></div>,
  parameters: {
    layout: 'padded', controls: { exclude: ['size', 'value', 'error', 'disabled', 'readOnly'] },
    docs: { description: { story: '21 вариант для сравнения. Focused и Typing используют визуальную фиксацию рамки; настоящий фокус можно получить кликом или клавишей Tab. Поля остаются интерактивными.' } },
  },
};

export const Icons: Story = {
  name: 'Иконки',
  render: args => <div className="field-examples">
    <TextField {...args} value={undefined} defaultValue="alex@example.com" showLeftIcon leftIcon={<Icon name="mail" />} rightIcon={undefined} />
    <TextField {...args} value={undefined} defaultValue="" label="Поиск" placeholder="Найти в каталоге" helperText="Введите название" showLeftIcon leftIcon={<Icon name="search" />} rightIcon={undefined} />
    <TextField {...args} value={undefined} defaultValue="" label="Поиск справа" showLeftIcon={false} showRightIcon rightIcon={<Icon name="search" />} helperText="Пример декоративной правой иконки" />
  </div>,
  parameters: { controls: { exclude: ['value', 'leftIcon', 'rightIcon', 'showLeftIcon', 'showRightIcon', 'label'] } },
};

export const Filled: Story = { name: 'Заполненное поле', args: { value: 'alex@example.com', showLeftIcon: true } };
export const Error: Story = { name: 'Ошибка', args: { value: 'alex@', error: true, showLeftIcon: true } };
export const Disabled: Story = { name: 'Disabled', args: { value: 'alex@example.com', disabled: true, showLeftIcon: true } };
export const ReadOnly: Story = { name: 'Read-only', args: { value: 'alex@example.com', readOnly: true, helperText: 'Поле доступно только для чтения' } };

function EmailForm() {
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  function submit(event: FormEvent) { event.preventDefault(); setTouched(true); setSubmitted(valid); }
  return <form className="field-form" onSubmit={submit} noValidate>
    <TextField label="Электронная почта" name="email" type="email" autoComplete="email" value={value} onValueChange={next => { setValue(next); setSubmitted(false); }} onBlur={() => setTouched(true)} helperText="Используем для уведомлений" error={touched && !valid} errorText={value ? 'Введите корректный адрес почты' : 'Укажите электронную почту'} required showLeftIcon placeholder="alex@example.com" />
    <Button type="submit">Сохранить</Button>
    <p className="field-form-status" role="status">{submitted ? `Адрес ${value} принят. Это демонстрация: данные никуда не отправляются.` : ''}</p>
  </form>;
}

export const Validation: Story = {
  name: 'Форма и валидация', render: () => <EmailForm />,
  parameters: { controls: { disable: true }, docs: { source: { code: '<TextField label="Электронная почта" value={email} onValueChange={setEmail} error={invalid} errorText="Введите корректный адрес почты" />' }, description: { story: 'Ошибка появляется после ухода из поля или отправки формы. Исправьте адрес и нажмите «Сохранить».' } } },
};

export const TypingAndClear: Story = {
  name: 'Ввод и очистка',
  render: args => <TextField {...args} value={undefined} defaultValue="" />,
  args: { onValueChange: fn(), onClear: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Электронная почта' });
    await userEvent.type(input, 'alex@example.com');
    await expect(input).toHaveValue('alex@example.com');
    await userEvent.click(canvas.getByRole('button', { name: 'Очистить поле «Электронная почта»' }));
    await expect(input).toHaveValue('');
    await expect(input).toHaveFocus();
    await expect(args.onClear).toHaveBeenCalledTimes(1);
  },
};
