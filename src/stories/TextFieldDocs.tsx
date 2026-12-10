import { Controls, Description, Primary, Stories, Title } from '@storybook/addon-docs/blocks';

export function TextFieldDocs() {
  return (
    <>
      <Title />
      <Description />
      <h2 id="textfield-playground">Интерактивный пример</h2>
      <p>Введите текст, очистите поле крестиком или измените свойства ниже. Значение синхронизировано с Controls.</p>
      <Primary />
      <Controls />
      <Stories title="Примеры" />
      <h2 id="textfield-states">Состояния и поведение</h2>
      <p>Default, Focused, Typing и Filled возникают при взаимодействии. В React не нужно передавать state: фокус определяет браузер, заполненность — значение поля. Error задаётся результатом проверки данных.</p>
      <p>Disabled полностью недоступен и пропускается клавишей Tab. Read-only сохраняет возможность фокуса и выделения текста, но запрещает редактирование.</p>
      <h2 id="textfield-icons">Иконки и очистка</h2>
      <p>Левый и правый слоты независимо включаются через showLeftIcon / showRightIcon. В слот можно передать React-элемент через leftIcon / rightIcon. Декоративная правая иконка заменяет крестик; без неё clearable показывает очистку при непустом значении.</p>
      <p>Крестик доступен с клавиатуры, имеет доступное имя и возвращает фокус в поле. В Disabled и Read-only очистка недоступна.</p>
      <h2 id="textfield-accessibility">Доступность</h2>
      <p>Подпись связана с input через label и id; placeholder не заменяет подпись. Пояснение и ошибка связаны через aria-describedby; ошибка также устанавливает aria-invalid. Обязательность передаётся нативным required.</p>
      <p>Проверяйте данные после завершения ввода или отправки формы. В примере формы пустая строка во время набора не окрашивается в красный немедленно.</p>
      <h2 id="textfield-tokens">Размеры и токены</h2>
      <p>Контрол S/M/L — 32/40/48 px; ширина по умолчанию 288 px, сжимается до ширины родителя. Внутренние боковые отступы — 8 px, зазор иконок — 8 px, скругление — 8 px. Label и helper text имеют отступ 8 px слева; расстояние от label до поля и от поля до helper text — 4 px. Цвета и геометрия связаны с общими токенами.</p>
      <p><a href="https://www.figma.com/design/ThvCUmwHiGCNbpJ1ff3Uza/?node-id=32-232" target="_blank" rel="noreferrer">Компонент в Figma ↗</a></p>
    </>
  );
}
