import { useEffect, useState } from 'react';
import { paletteTokens, semanticColors } from './color-data';
import { contrastRatio, normalizeHex } from './color-utils';

const groups = [
  { key: 'gray', title: 'Серый', role: 'Текст, фоны и рамки' },
  { key: 'purple', title: 'Фиолетовый', role: 'Основной цвет' },
  { key: 'red', title: 'Красный', role: 'Danger' },
  { key: 'orange', title: 'Оранжевый', role: 'Warning' },
  { key: 'green', title: 'Зелёный', role: 'Success' },
  { key: 'base', title: 'Базовые', role: 'Белый и чёрный' },
];

function useResolvedColors() {
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    const result: Record<string, string> = {};
    for (const token of [...paletteTokens, ...semanticColors]) {
      const value = css.getPropertyValue(token.cssVar).trim();
      if (value) {
        try { result[token.cssVar] = normalizeHex(value); } catch { /* Token fallback is shown below. */ }
      }
    }
    setValues(result);
  }, []);
  return values;
}

export type PaletteSection = 'primitives' | 'semantics' | 'contrast';

export function PalettePage({ section }: { section?: PaletteSection }) {
  const [query, setQuery] = useState('');
  const [copyMode, setCopyMode] = useState('hex');
  const [message, setMessage] = useState('');
  const [foreground, setForeground] = useState('gray/950');
  const [background, setBackground] = useState('gray/200');
  const resolved = useResolvedColors();
  const color = (name: string): string => {
    const token = paletteTokens.find(t => t.name === name)!;
    return resolved[token.cssVar] || token.hex;
  };
  const search = query.trim().toLowerCase();
  const filtered = paletteTokens.filter(t => `${t.name} ${color(t.name)} ${t.cssVar}`.toLowerCase().includes(search));
  const filteredSemantic = semanticColors.filter(t => `${t.name} ${t.primitive} ${t.cssVar}`.toLowerCase().includes(search));
  const ratio = contrastRatio(color(foreground), color(background));

  async function copy(name: string, cssVar: string) {
    const value = copyMode === 'hex' ? color(name) : `var(${cssVar})`;
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      setMessage(`Скопировано: ${value}`);
    } catch {
      setMessage(`Скопируйте вручную: ${value}`);
    }
  }

  return <main className="foundation-page sb-unstyled">
    <header className="foundation-header">
      <p className="foundation-eyebrow">ОСНОВЫ ДИЗАЙН-СИСТЕМЫ</p>
      <h1>{section ? { primitives: 'Оттенки', semantics: 'Семантика', contrast: 'Контраст' }[section] : 'Палитра'}</h1>
      <p>Пять шкал 50–950, белый и чёрный. Статические токены задают цвет; семантические описывают его назначение.</p>
    </header>
    {section !== 'contrast' && <section className="foundation-controls" aria-label="Настройка палитры">
      <label>Поиск токена<input value={query} onChange={e => setQuery(e.target.value)} placeholder="purple/100, warning или #C64F18" type="search" /></label>
      {section !== 'semantics' && <label>Копировать<select value={copyMode} onChange={e => setCopyMode(e.target.value)}><option value="hex">HEX-значение</option><option value="variable">CSS-переменную</option></select></label>}
    </section>}
    {section !== 'semantics' && section !== 'contrast' && <p className="palette-copy-status" role="status">{message || 'Нажмите на образец, чтобы скопировать цвет или переменную.'}</p>}
    {(!section || section === 'primitives') && <section id="palette-primitives" tabIndex={-1} aria-labelledby="primitives-title">
      <h2 id="primitives-title">Оттенки</h2>
      <p className="foundation-note">57 статических токенов. Показаны действующие CSS-значения. purple/600 в React — {color('purple/600')}, в исходной палитре Figma — #673AB7. Существующее значение проекта сохранено.</p>
      {filtered.length === 0 && <p>Нет оттенков по этому запросу.</p>}
      {groups.map(group => {
        const tokens = filtered.filter(t => t.name.startsWith(group.key + '/'));
        if (!tokens.length) return null;
        return <section className="palette-scale" key={group.key} aria-label={group.title}>
          <h3>{group.title} <span>{group.role}</span></h3>
          <div className="palette-grid">{tokens.map(token => {
            const hex = color(token.name);
            const onColor = contrastRatio(hex, '#FFFFFF') >= contrastRatio(hex, '#121212') ? '#FFFFFF' : '#121212';
            return <article className="palette-cell" key={token.name}>
              <button className="palette-swatch" style={{ background: `var(${token.cssVar})`, color: onColor }} onClick={() => void copy(token.name, token.cssVar)} aria-label={`Скопировать ${token.name}`}>
                <span>{token.name.split('/')[1]}</span>
                <span className="swatch-copy" aria-hidden="true">↗</span>
              </button>
              <code className="palette-token-name">{token.name}</code>
              <span className="palette-hex">{hex}</span>
            </article>;
          })}</div>
        </section>;
      })}
    </section>}
    {(!section || section === 'semantics') && <section id="palette-semantics" tabIndex={-1} aria-labelledby="semantics-title">
      <h2 id="semantics-title">Семантика</h2>
      <p className="foundation-note">Компоненты используют семантику, а не прямой HEX. Пример: кнопка → action/secondary/default → purple/100.</p>
      <div className="foundation-table-scroll"><table className="foundation-table">
        <thead><tr><th scope="col">Роль</th><th scope="col">Статический токен</th><th scope="col">Цвет</th><th scope="col">CSS-переменная</th></tr></thead>
        <tbody>{filteredSemantic.map(token => <tr key={token.name}>
          <th scope="row"><code>{token.name}</code></th><td><code>{token.primitive}</code></td>
          <td><span className="semantic-color"><span aria-hidden="true" className="semantic-dot" style={{ background: `var(${token.cssVar})` }} />{resolved[token.cssVar] || color(token.primitive)}</span></td>
          <td><code>{token.cssVar}</code></td>
        </tr>)}</tbody>
      </table></div>
      {filteredSemantic.length === 0 && <p>Нет семантических токенов по этому запросу.</p>}
    </section>}
    {(!section || section === 'contrast') && <section id="palette-contrast" tabIndex={-1} aria-labelledby="contrast-title">
      <h2 id="contrast-title">Контраст</h2>
      <p className="foundation-note">Primary — gray/950, Secondary — gray/700. Оба уровня проходят AA на трёх основных фонах.</p>
      <div className="contrast-grid">{['base/white', 'gray/100', 'gray/200'].map(bg => <article className="contrast-card" key={bg} style={{ background: `var(${paletteTokens.find(p => p.name === bg)!.cssVar})` }}>
        <h3>{bg}</h3>
        {['gray/950', 'gray/700'].map((fg, i) => <p key={fg} style={{ color: color(fg) }}>{i === 0 ? 'Primary' : 'Secondary'} · {contrastRatio(color(fg), color(bg)).toFixed(2)}:1 <span className="contrast-pass">AA</span></p>)}
      </article>)}</div>
      <h3>Проверить другую пару</h3>
      <div className="foundation-controls"><label>Текст<select value={foreground} onChange={e => setForeground(e.target.value)}>{paletteTokens.map(t => <option value={t.name} key={t.name}>{t.name}</option>)}</select></label><label>Фон<select value={background} onChange={e => setBackground(e.target.value)}>{paletteTokens.map(t => <option value={t.name} key={t.name}>{t.name}</option>)}</select></label></div>
      <div className="contrast-sample" style={{ background: color(background), color: color(foreground) }}><p>Пример текста · Aa Бб 123</p></div>
      <p className="contrast-result" aria-live="polite"><strong>{ratio.toFixed(2)}:1</strong> · {ratio >= 7 ? 'AAA для обычного текста' : ratio >= 4.5 ? 'AA для обычного текста' : ratio >= 3 ? 'Только крупный текст AA' : 'Не проходит AA'}</p>
      <p className="foundation-note">AA: 4.5:1 для обычного текста; 3:1 для крупного (от 24 px либо примерно 18.7 px при жирном начертании). Между уровнями текста нет отдельного требования WCAG.</p>
    </section>}
    <a href="https://www.figma.com/design/ThvCUmwHiGCNbpJ1ff3Uza/?node-id=41-346" target="_blank" rel="noreferrer">Палитра в Figma ↗</a>
  </main>;
}
