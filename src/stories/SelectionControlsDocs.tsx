import { Description, Stories, Title } from '@storybook/addon-docs/blocks';

export function SelectionControlsDocs() {
  return (
    <>
      <Title />
      <Description />
      <Stories title="Компоненты и состояния" />
      <h2 id="selection-choice">Как выбрать компонент</h2>
      <ul>
        <li><strong>Checkbox</strong> — независимый выбор нескольких значений. Indeterminate показывает, что в дочернем списке выбрана только часть элементов. Первое нажатие снимает выбор, следующее выбирает всё.</li>
        <li><strong>Radio</strong> — ровно один вариант из взаимоисключающей группы.</li>
        <li><strong>Switch</strong> — немедленное включение или выключение настройки.</li>
      </ul>
      <h2 id="selection-content">Подписи и пояснения</h2>
      <p>Кликабельна вся строка. Подпись формулируйте как состояние или выбор, helper text используйте только когда без него последствие неочевидно.</p>
      <h2 id="selection-accessibility">Доступность</h2>
      <p>Компоненты используют нативные input. Checkbox и Switch переключаются Space, Radio поддерживает стандартное поведение группы. Focus всегда остаётся видимым.</p>
      <h2 id="selection-tokens">Токены</h2>
      <p>Все три компонента используют общие selection-токены для границы, выбранного состояния, disabled, error и focus.</p>
    </>
  );
}
