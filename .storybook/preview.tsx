import type { Preview } from '@storybook/react-vite';
import { Controls, Description, Primary, Stories, Title } from '@storybook/addon-docs/blocks';
import '../src/tokens.css';
import '../src/foundations/colors.css';
import '../src/foundations/typography.css';
import '../src/foundations/foundations.css';
import '../src/stories/catalog.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: { expanded: true, sort: 'requiredFirst' },
        options: { storySort: { order: ['Типографика', 'Палитра', 'Иконки', 'Кнопка', 'Текстовое поле', 'Табы', 'Selection controls', 'Dropdown'] } },
    a11y: { test: 'error' },
    docs: {
      toc: {
        headingSelector: 'h2',
        contentsSelector: '.sbdocs-content',
        ignoreSelector: '.docs-story *, .skip-toc',
      },
      codePanel: true,
      page: () => (
        <>
          <Title />
          <Description />
          <Primary />
          <Controls />
          <Stories title="Примеры" />
        </>
      ),
    },
  },
};

export default preview;
