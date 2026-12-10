import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

const sidebarStyleId = 'design-system-flat-sidebar';

if (!document.getElementById(sidebarStyleId)) {
  const sidebarStyle = document.createElement('style');
  sidebarStyle.id = sidebarStyleId;
  sidebarStyle.textContent = `
    #storybook-explorer-tree .sidebar-item > a:first-child,
    #storybook-explorer-tree .sidebar-item > button:first-child {
      padding-left: 12px !important;
      gap: 0 !important;
    }

    #storybook-explorer-tree .sidebar-item > a:first-child > div:first-child,
    #storybook-explorer-tree .sidebar-item > button:first-child > div:first-child {
      display: none !important;
    }
  `;
  document.head.append(sidebarStyle);
}

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Дизайн-система',
    brandUrl: '?path=/docs/button--' + encodeURIComponent('документация'),
    colorPrimary: '#673ab7',
    colorSecondary: '#673ab7',
    appBg: '#f7f7f8',
    appContentBg: '#ffffff',
    appBorderColor: '#e6e6eb',
    fontBase: 'system-ui, sans-serif',
  }),
  sidebar: { showRoots: false },
});
