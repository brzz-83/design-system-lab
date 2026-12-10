import { Controls, Description, Primary, Stories, Title } from '@storybook/addon-docs/blocks';

export function IconDocs() {
  return (
    <>
      <Title />
      <Description />
      <h2 id="icon-playground">Настройка</h2>
      <p>Выберите имя и размер. Цвет наследуется от текста через <code>currentColor</code>.</p>
      <Primary />
      <Controls />
      <Stories title="Каталог" />
      <h2 id="icon-accessibility">Доступность</h2>
      <p>Декоративная иконка скрыта от скринридера. Если иконка сама передаёт смысл, укажите свойство <code>label</code>. Иконка без текстовой подписи внутри кнопки также требует доступного имени у кнопки.</p>
      <h2 id="icon-source">Источник</h2>
      <p>Набор основан на Lucide: размеры 16, 20 и 24 px, скруглённые окончания линий и фиксированная толщина штриха 1.5 px. В стартовой библиотеке 24 часто используемые иконки.</p>
    </>
  );
}
