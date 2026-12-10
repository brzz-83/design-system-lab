import { Controls, Description, Primary, Stories, Title } from '@storybook/addon-docs/blocks';

export function ButtonDocs() {
  return (
        <>
          <Title />
          <Description />
          <h2 id="button-playground">Интерактивный пример</h2>
          <p>Изменяйте свойства ниже. Наведение и нажатие работают в браузере; клавиша Tab показывает фокус.</p>
          <Primary />
          <Controls />
          <Stories title="Примеры" />
          <h2 id="button-usage">Применение</h2>
          <ul>
            <li><strong>Primary</strong> — главное действие в группе. Secondary — дополнительные действия.</li>
            <li>Danger — разрушительное действие; Warning — действие с последствиями; Success — подтверждение.</li>
            <li>Используйте подписи, называющие действие: «Сохранить», «Удалить», «Подтвердить».</li>
          </ul>
          <h2 id="button-accessibility">Доступность</h2>
          <p>Компонент использует нативный button: Enter и Space активируют его, disabled исключает из порядка Tab. Для перехода на другую страницу нужна ссылка, а не кнопка.</p>
          <p>Текст активных состояний проходит WCAG AA на белом фоне. Disabled визуально приглушён и не является интерактивным. На сенсорных экранах используйте L или увеличенную область нажатия.</p>
          <h2 id="button-tokens">Типографика и токены</h2>
          <p>RF Dewi, вес 600; высоты S/M/L — 32/40/48 px, отступы — 16/20/24 px, скругление — 8 px. Ширина определяется надписью и боковыми отступами, без минимального ограничения. Статическая палитра связана с семантическими токенами и переменными компонента.</p>
          <p>Подключены RF Dewi Regular, Semibold и Bold. Вес кнопки 600 отображается точным файлом Semibold.</p>
          <p><a href="https://www.figma.com/design/ThvCUmwHiGCNbpJ1ff3Uza/?node-id=16-65" target="_blank" rel="noreferrer">Компонент в Figma ↗</a></p>
        </>
  );
}
