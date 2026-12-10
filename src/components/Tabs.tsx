import { useRef, useState, type KeyboardEvent } from 'react';
import { Icon, type IconName } from './Icon';
import './tabs.css';

export type TabsLevel = 1 | 2;

export type TabItem = {
  id: string;
  label: string;
  icon?: IconName;
  disabled?: boolean;
};

export type TabsProps = {
  items: TabItem[];
  level?: TabsLevel;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
};

export function Tabs({
  items,
  level = 1,
  value,
  defaultValue,
  onValueChange,
  label = 'Разделы',
}: TabsProps) {
  const firstEnabled = items.find(item => !item.disabled)?.id;
  const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled);
  const selected = value ?? internalValue;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (id: string) => {
    if (value === undefined) setInternalValue(id);
    onValueChange?.(id);
  };

  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const enabled = items.map((item, itemIndex) => ({ item, itemIndex })).filter(({ item }) => !item.disabled);
    const current = enabled.findIndex(({ itemIndex }) => itemIndex === index);
    let target = current;

    if (event.key === 'ArrowRight') target = (current + 1) % enabled.length;
    else if (event.key === 'ArrowLeft') target = (current - 1 + enabled.length) % enabled.length;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = enabled.length - 1;
    else return;

    event.preventDefault();
    const next = enabled[target];
    tabRefs.current[next.itemIndex]?.focus();
    select(next.item.id);
  };

  return (
    <div className="tabs" data-level={level} role="tablist" aria-label={label}>
      {items.map((item, index) => {
        const active = item.id === selected;
        return (
          <button
            key={item.id}
            ref={node => { tabRefs.current[index] = node; }}
            className="tabs__item"
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            disabled={item.disabled}
            onClick={() => select(item.id)}
            onKeyDown={event => moveFocus(event, index)}
          >
            {item.icon && <Icon className="tabs__icon" name={item.icon} size={level === 1 ? 20 : 16} />}
            <span className="tabs__label">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
