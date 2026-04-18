import type { ReactNode } from 'react';

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export const Container = ({ children, className }: ContainerProps) => (
  <div className={['mx-auto w-full max-w-content px-5 md:px-8 xl:px-12', className ?? ''].join(' ')}>
    {children}
  </div>
);
