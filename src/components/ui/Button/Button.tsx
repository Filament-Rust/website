import type { ButtonHTMLAttributes, ReactNode } from 'react';

import cn from 'clsx';

import styles from './Button.module.scss';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  children: ReactNode;
}

const variantClass = {
  primary: styles.primary,
  ghost: styles.ghost,
} as const;

const Button = ({
  variant = 'ghost',
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) => (
  <button type={type} className={cn(styles.button, variantClass[variant], className)} {...rest}>
    {children}
  </button>
);

export default Button;
