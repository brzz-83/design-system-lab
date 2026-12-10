import { useState } from 'react';

const headings = [
  { name: 'H1', size: 48, example: 'Главный заголовок', usage: 'Название страницы' },
  { name: 'H2', size: 40, example: 'Заголовок раздела', usage: 'Основные разделы' },
  { name: 'H3', size: 32, example: 'Заголовок подраздела', usage: 'Подразделы страницы' },
  { name: 'H4', size: 24, example: 'Заголовок блока', usage: 'Карточки и блоки' },
  { name: 'H5', size: 20, example: 'Заголовок группы', usage: 'Группы содержимого' },
  { name: 'H6', size: 16, example: 'Заголовок элемента', usage: 'Небольшие элементы' },
];
const paragraphs = [
  { name: 'Paragraph L', className: 'ds-paragraph-l', size: 20, line: 28, token: 'paragraph-l', usage: 'Вводный текст и короткие акценты', example: 'Крупный вводный текст помогает быстро понять основную мысль раздела.' },
  { name: 'Paragraph M', className: 'ds-paragraph-m', size: 16, line: 24, token: 'paragraph-m', usage: 'Основной текст для чтения', example: 'Основной текст помогает раскрыть содержание страницы. Используйте его для описаний, пояснений и других текстов, которые пользователь читает последовательно.' },
  { name: 'Paragraph S', className: 'ds-paragraph-s', size: 14, line: 20, token: 'paragraph-s', usage: 'Компактный основной текст', example: 'Компактный текст для карточек, списков и плотных интерфейсов.' },
  { name: 'Caption', className: 'ds-caption', size: 12, line: 20, token: 'caption', usage: 'Подписи, даты и метаданные', example: 'Обновлено сегодня · Подпись к изображению' },
];

export function TypographyPage() {
  const [sample, setSample] = useState('');
  const [tone, setTone] = useState('primary');
  return <main className="foundation-page sb-unstyled">
    <header className="foundation-header">
      <p className="foundation-eyebrow">ОСНОВЫ ДИЗАЙН-СИСТЕМЫ</p>
      <h1>Типографика</h1>
      <p>RF Dewi Expanded для заголовков, RF Dewi для основного текста. Размеры и интерлиньяж связаны с общей шкалой Sizes.</p>
    </header>
    <section className="foundation-controls" aria-label="Настройка образца">
      <label>Свой текст<input value={sample} onChange={e => setSample(e.target.value)} placeholder="Введите текст для проверки всех стилей" maxLength={200} /></label>
      <label>Цвет текста<select value={tone} onChange={e => setTone(e.target.value)}><option value="primary">Primary · gray/950</option><option value="secondary">Secondary · gray/700</option></select></label>
    </section>
    <section aria-labelledby="heading-styles">
      <h2 id="heading-styles">Заголовки</h2>
      <p className="foundation-note">Интерлиньяж 100%. Семейство — RF Dewi Expanded. Токен веса 750 из Figma отображается доступным статическим начертанием Ultrabold 800.</p>
      {headings.map(h => <article className="type-specimen" key={h.name}>
        <div className="type-meta"><strong>{h.name}</strong><span>{h.size} / {h.size} px</span><span>{h.usage}</span><code>--type-{h.name.toLowerCase()}-font-size</code></div>
        <p className={`ds-${h.name.toLowerCase()} type-sample`} style={{ color: `var(--color-text-${tone})` }}>{sample || h.example}</p>
      </article>)}
    </section>
    <section aria-labelledby="paragraph-styles">
      <h2 id="paragraph-styles">Paragraph и Caption</h2>
      {paragraphs.map(p => <article className="type-specimen" key={p.name}>
        <div className="type-meta"><strong>{p.name}</strong><span>{p.size} / {p.line} px</span><span>{p.usage}</span><code>--{p.token}-font-size</code></div>
        <p className={`${p.className} type-sample`} style={{ color: `var(--color-text-${tone})` }}>{sample || p.example}</p>
      </article>)}
    </section>
    <section aria-labelledby="overline-styles">
      <h2 id="overline-styles">Overline</h2>
      <p className="foundation-note">Короткие надзаголовки и категории. Верхний регистр, разрядка 8% от кегля. В текущей Figma варианты Medium и Semi Bold фактически используют Regular — образцы ниже сохраняют это значение.</p>
      {(['S', 'M'] as const).flatMap(size => ['Medium', 'Semi Bold'].map(weight => <article className="type-specimen" key={size + weight}>
        <div className="type-meta"><strong>Overline {size} / {weight}</strong><span>{size === 'S' ? '12 / 16 px · +0.96 px' : '14 / 20 px · +1.12 px'}</span><span>Текущее начертание: Regular 400</span></div>
        <p className={`ds-overline-${size.toLowerCase()} type-sample`} style={{ color: `var(--color-text-${tone})` }}>{sample || 'Новые возможности'}</p>
      </article>))}
    </section>
    <section aria-labelledby="typography-code"><h2 id="typography-code">Использование в коде</h2><pre className="foundation-code"><code>{'<h1 className="ds-h1">Заголовок страницы</h1>\n<p className="ds-paragraph-m">Основной текст</p>\n<p className="ds-caption">Подпись к изображению</p>'}</code></pre><p className="foundation-note">Уровень HTML-заголовка выбирайте по структуре страницы. Внешний размер можно задавать независимо классом.</p></section>
    <a href="https://www.figma.com/design/ThvCUmwHiGCNbpJ1ff3Uza/?node-id=19-65" target="_blank" rel="noreferrer">Типографика в Figma ↗</a>
  </main>;
}
