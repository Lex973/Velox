import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';

export const Footer = () => (
  <footer className="border-t border-border bg-base py-8">
    <Container className="flex flex-col gap-4 text-sm text-subdued sm:flex-row sm:items-center sm:justify-between">
      <Logo />
      <p>Портфолио-проект. Данные, кейсы и контакты используются как демонстрационные.</p>
    </Container>
  </footer>
);
