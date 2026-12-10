import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName, type IconSize } from './Icon';
import './button.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'warning'
  | 'success';
  
export type ButtonSize = 's' | 'm' | 'l';

// Props — свойства экземпляра, как Type и Size в Figma.
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: IconName;
  rightIcon?: IconName;
};

const iconSizeByButtonSize: Record<ButtonSize, IconSize> = { s: 16, m: 20, l: 24 };

export function Button({
  variant = 'primary', size = 'm', type = 'button',
  leftIcon, rightIcon, className = '', children, ...props
}: ButtonProps) {
  return (
    <button type={type} className={`button ${className}`} data-variant={variant} data-size={size} {...props}>
      {leftIcon && <Icon className="button__icon" name={leftIcon} size={iconSizeByButtonSize[size]} />}
      <span className="button__label">{children}</span>
      {rightIcon && <Icon className="button__icon" name={rightIcon} size={iconSizeByButtonSize[size]} />}
    </button>
  );
}
