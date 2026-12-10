import type { Meta, StoryObj } from '@storybook/react-vite';
import { PalettePage } from '../foundations/PalettePage';

const meta = {
  id: 'палитра',
  title: 'Палитра',
  component: PalettePage,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      page: () => <PalettePage />,
      toc: { headingSelector: 'h2', contentsSelector: '.foundation-page' },
    },
  },
} satisfies Meta<typeof PalettePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Shades: Story = { name: 'Оттенки', args: { section: 'primitives' } };
export const Semantics: Story = { name: 'Семантика', args: { section: 'semantics' } };
export const Contrast: Story = { name: 'Контраст', args: { section: 'contrast' } };
