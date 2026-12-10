import { ButtonDocs } from './ButtonDocs';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button, type ButtonSize, type ButtonVariant } from '../components/Button';
import { iconNames } from '../components/Icon';

const variants: ButtonVariant[] = ['primary', 'secondary', 'danger', 'warning', 'success'];
const sizes: ButtonSize[] = ['s', 'm', 'l'];
const labels: Record<ButtonVariant, string> = {
  primary: 'Сохранить', secondary: 'Подробнее', danger: 'Удалить', warning: 'Проверить', success: 'Подтвердить',
};

const meta = {
  id: 'button',
  title: 'Кнопка',
  component: Button,
  tags: ['autodocs'],
  args: { variant: 'primary', size: 'm', children: 'Сохранить', disabled: false, leftIcon: undefined, rightIcon: undefined, onClick: fn() },
  argTypes: {
    variant: { name: 'variant', control: 'select', options: variants, description: 'Вид действия.', table: { defaultValue: { summary: 'primary' } } },
    size: { control: 'inline-radio', options: sizes, description: 'S — 32 px, M — 40 px, L — 48 px.', table: { defaultValue: { summary: 'm' } } },
    children: { control: 'text', description: 'Текст кнопки.' },
    disabled: { control: 'boolean', description: 'Недоступная кнопка не реагирует на нажатия.', table: { defaultValue: { summary: 'false' } } },
    leftIcon: { control: 'select', options: [undefined, ...iconNames], description: 'Иконка слева. None выключает её.' },
    rightIcon: { control: 'select', options: [undefined, ...iconNames], description: 'Иконка справа. None выключает её.' },
    onClick: { control: false, description: 'Обработчик нажатия. События видны в Actions.' },
    type: { control: 'select', options: ['button', 'submit', 'reset'], description: 'HTML-тип кнопки.', table: { defaultValue: { summary: 'button' } } },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: { page: ButtonDocs, description: { component: 'Кнопка запускает действие. Пять видов, три размера и единая система состояний. Свойства соответствуют компоненту Button в Figma.' } },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };

export const WithIcons: Story = { name: 'Иконки', args: { leftIcon: 'plus', rightIcon: 'chevron-right', children: 'Добавить' } };

export const Variants: Story = {
  name: 'Виды',
  render: args => (
    <div className="catalog-variants">
      {variants.map(variant => (
        <div className="catalog-example" key={variant}>
          <span className="catalog-label">{variant}</span>
          <Button {...args} variant={variant}>{labels[variant]}</Button>
        </div>
      ))}
    </div>
  ),
  parameters: {
    controls: { exclude: ['variant', 'children'] },
    docs: { description: { story: 'Primary — основной акцент. Остальные виды используют светлые фоны и тёмный текст. Вид не должен быть единственным обозначением смысла: используйте понятную подпись.' } },
  },
};

export const Sizes: Story = {
  name: 'Размеры',
  render: args => (
    <div className="catalog-size-grid">
      {variants.map(variant => (
        <div className="catalog-size-row" key={variant}>
          <span className="catalog-label">{variant}</span>
          {sizes.map(size => (
            <div className="catalog-example" key={size}>
              <span className="catalog-label">{size.toUpperCase()} · {{ s: 32, m: 40, l: 48 }[size]} px</span>
              <Button {...args} variant={variant} size={size}>{labels[variant]}</Button>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
  parameters: { controls: { exclude: ['variant', 'size', 'children'] } },
};

export const States: Story = {
  name: 'Состояния',
  render: args => (
    <div className="catalog-table-scroll">
      <table className="catalog-state-table">
        <caption>Визуальные состояния кнопки</caption>
        <thead><tr><th scope="col">Вид</th>{['Default', 'Hover', 'Active', 'Focus', 'Disabled'].map(state => <th scope="col" key={state}>{state}</th>)}</tr></thead>
        <tbody>{variants.map(variant => (
          <tr key={variant}>
            <th scope="row">{variant}</th>
            {['default', 'hover', 'active', 'focus', 'disabled'].map(state => (
              <td key={state}>
                <div className="state-sample" data-preview-state={state}>
                  <Button {...args} variant={variant} disabled={state === 'disabled'}>{labels[variant]}</Button>
                </div>
              </td>
            ))}
          </tr>
        ))}</tbody>
      </table>
    </div>
  ),
  parameters: {
    layout: 'padded',
    controls: { exclude: ['variant', 'children', 'disabled'] },
    docs: { description: { story: 'Матрица фиксирует внешний вид состояний для сравнения. Это демонстрационные CSS-стили внутри Storybook; в самом компоненте Hover, Active и Focus возникают при взаимодействии.' } },
  },
};

export const LongLabel: Story = {
  name: 'Длинная подпись',
  args: { children: 'Сохранить изменения профиля', variant: 'secondary' },
  parameters: { docs: { description: { story: 'Ширина растёт вместе с подписью. Кнопка не обрезает текст. Для маленького экрана используйте короткую формулировку.' } } },
};

export const Disabled: Story = {
  name: 'Недоступная кнопка',
  args: { disabled: true, onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button');
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Keyboard: Story = {
  name: 'Клавиатура и нажатия',
  args: { onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button');
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};
