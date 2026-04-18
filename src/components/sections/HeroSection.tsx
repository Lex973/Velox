import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { heroMetrics } from '@/lib/content';
import { scrollToSection } from '@/lib/scroll';
import { trackCtaClick } from '@/lib/analytics';
import { useSectionTracking } from '@/hooks/useSectionTracking';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { AnimatedStat } from '@/components/ui/AnimatedStat';
import { Reveal } from '@/components/ui/Reveal';

export const HeroSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.45 });
  useSectionTracking('hero', isInView);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative overflow-hidden border-b border-border pt-28 sm:pt-32 lg:pt-36"
    >
      <Container className="min-h-[calc(100vh-5rem)] pb-20 lg:pb-24">
        <div className="min-w-0 max-w-4xl">
          <Reveal>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-subdued">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" />
              We grow tech companies
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="max-w-4xl font-display text-[3rem] font-bold leading-[0.94] text-text sm:text-[4rem] lg:text-[5.2rem] xl:text-[6rem]">
              Растём.
              <br />
              Считаем.
              <br />
              Масштабируем.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-subdued">
              Velox — performance-агентство для tech-стартапов, SaaS-компаний и IT-сервисов. Платный
              трафик, SEO, аналитика и CRO с фокусом на CAC, LTV и окупаемость канала.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button
                href="#contact"
                onClick={() => {
                  scrollToSection('contact');
                  trackCtaClick('hero_cta');
                }}
                className="gap-2"
              >
                Получить стратегию
                <ArrowUpRight size={18} />
              </Button>
              <button
                type="button"
                className="inline-flex items-center gap-2 text-sm font-semibold text-text transition-colors hover:text-subdued"
                onClick={() => scrollToSection('services')}
              >
                Посмотреть подход
                <ArrowDownRight size={18} />
              </button>
            </div>
            <p className="mt-4 text-sm text-subdued">Ответим в течение 2 часов</p>
          </Reveal>

          <div className="mt-12 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
            {heroMetrics.map((metric, index) => (
              <Reveal key={metric.label} delay={0.18 + index * 0.08}>
                <AnimatedStat {...metric} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
