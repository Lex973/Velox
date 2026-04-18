import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
};

export const PageHero = ({ eyebrow, title, description, aside }: PageHeroProps) => (
  <section className="border-b border-border bg-base pt-28 sm:pt-32 lg:pt-36">
    <Container className="grid gap-10 pb-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:pb-20">
      <Reveal>
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-subdued">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-[2.75rem] font-bold leading-[0.98] text-text sm:text-[3.6rem] lg:text-[4.4rem]">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-subdued">{description}</p>
      </Reveal>
      {aside ? <Reveal delay={0.1}>{aside}</Reveal> : null}
    </Container>
  </section>
);
