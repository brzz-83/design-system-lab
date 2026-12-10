import { Controls, Description, Primary, Stories, Title } from '@storybook/addon-docs/blocks';

export function TabsDocs() {
  return (
    <>
      <Title />
      <Description />
      <h2 id="tabs-playground">Интерактивный пример</h2>
      <p>Переключайте уровень и состав вкладок. Стрелки влево и вправо меняют активную вкладку, Home и End переходят к краям списка.</p>
      <Primary />
      <Controls />
      <Stories title="Примеры" />
      <h2 id="tabs-levels">Уровни</h2>
      <p><strong>Level 1</strong> переключает крупные разделы продукта. <strong>Level 2</strong> переключает локальные представления внутри выбранного раздела.</p>
      <h2 id="tabs-usage">Применение</h2>
      <ul>
        <li>Используйте короткие и сопоставимые подписи.</li>
        <li>Не переносите подписи на две строки и не смешивайте уровни в одной группе.</li>
        <li>Если вкладки не помещаются, используйте горизонтальный скролл, а не сжатие текста.</li>
      </ul>
      <h2 id="tabs-accessibility">Доступность</h2>
      <p>Группа использует роли tablist и tab, состояние aria-selected и roving tabindex. Disabled-вкладки пропускаются клавиатурной навигацией.</p>
      <h2 id="tabs-tokens">Токены</h2>
      <p>Компонент использует общие семантические цвета текста, поверхности, primary-action и focus. Иконки наследуют цвет текста и имеют толщину 1.5 px.</p>
    </>
  );
}
