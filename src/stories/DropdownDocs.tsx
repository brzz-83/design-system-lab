import { Description, Stories, Title } from '@storybook/addon-docs/blocks';

export function DropdownDocs() {
  return <>
    <Title />
    <Description />
    <Stories title="Примеры и состояния" />
    <h2 id="dropdown-usage">Использование</h2>
    <p>Dropdown подходит для выбора одного значения из заранее известного списка. Если вариантов меньше пяти и место позволяет, лучше использовать Radio.</p>
    <h2 id="dropdown-content">Подписи</h2>
    <p>Label называет параметр, placeholder предлагает действие, а helper text объясняет последствия выбора.</p>
    <h2 id="dropdown-accessibility">Доступность</h2>
    <p>Кастомный listbox поддерживает Tab, Enter, Space, Escape, Home, End и стрелки. Триггер сообщает скринридеру открыто ли меню, а выбранный пункт отмечен через aria-selected.</p>
  </>;
}
