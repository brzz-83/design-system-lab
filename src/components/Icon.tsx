import {
  Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, CircleAlert,
  CircleCheck, Download, Eye, EyeOff, Home, Info, Mail, Menu, Minus,
  MoreHorizontal, Pencil, Plus, Search, Settings, Trash2, TriangleAlert,
  User, X, type LucideIcon, type LucideProps,
} from 'lucide-react';

export const iconNames = [
  'search', 'close', 'mail', 'check', 'chevron-down', 'chevron-left',
  'chevron-right', 'plus', 'minus', 'trash', 'pencil', 'settings', 'user',
  'home', 'menu', 'more-horizontal', 'info', 'alert-circle', 'alert-triangle',
  'check-circle', 'eye', 'eye-off', 'calendar', 'download',
] as const;

export type IconName = (typeof iconNames)[number];
export type IconSize = 16 | 20 | 24;

const icons: Record<IconName, LucideIcon> = {
  search: Search, close: X, mail: Mail, check: Check,
  'chevron-down': ChevronDown, 'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight, plus: Plus, minus: Minus, trash: Trash2,
  pencil: Pencil, settings: Settings, user: User, home: Home, menu: Menu,
  'more-horizontal': MoreHorizontal, info: Info, 'alert-circle': CircleAlert,
  'alert-triangle': TriangleAlert, 'check-circle': CircleCheck,
  eye: Eye, 'eye-off': EyeOff, calendar: Calendar, download: Download,
};

export type IconProps = Omit<LucideProps, 'size'> & {
  name: IconName;
  size?: IconSize;
  label?: string;
};

/** Icons inherit text color and are decorative unless `label` is provided. */
export function Icon({ name, size = 16, label, strokeWidth = 1.5, className, ...props }: IconProps) {
  const Glyph = icons[name];
  return (
    <Glyph
      className={['ds-icon', className].filter(Boolean).join(' ')}
      size={size}
      strokeWidth={strokeWidth}
      color="currentColor"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
      {...props}
    />
  );
}
