import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type SharedProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
  className?: string;
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
    to?: never;
  };

type LinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: never;
  };

type RouterLinkProps = SharedProps &
  Omit<ComponentProps<typeof Link>, 'className' | 'children'> & {
    href?: never;
  };

const baseClassName =
  'inline-flex min-h-11 items-center justify-center rounded px-8 py-3.5 text-sm font-semibold tracking-[0.02em] transition-all duration-200 ease-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text';

const variantClassNames = {
  primary: 'bg-accent text-text hover:bg-accentHover',
  secondary: 'border-2 border-text bg-transparent text-text hover:bg-text hover:text-base',
};

const buildClassName = (
  variant: 'primary' | 'secondary',
  fullWidth?: boolean,
  className?: string,
) =>
  [baseClassName, variantClassNames[variant], fullWidth ? 'w-full' : '', className ?? '']
    .filter(Boolean)
    .join(' ');

export const Button = ({
  children,
  variant = 'primary',
  fullWidth,
  className,
  ...props
}: ButtonProps | LinkProps | RouterLinkProps) => {
  const classes = buildClassName(variant, fullWidth, className);

  if ('to' in props && props.to) {
    const linkProps = props as RouterLinkProps;
    const { to, ...restLinkProps } = linkProps;
    return (
      <Link to={to} {...restLinkProps} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const linkProps = props as LinkProps;
    return (
      <a {...linkProps} className={classes}>
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonProps;
  return (
    <button {...buttonProps} className={classes}>
      {children}
    </button>
  );
};
