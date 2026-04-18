import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { steps } from '@/lib/content';
import { scrollToSection } from '@/lib/scroll';
import { trackCtaClick } from '@/lib/analytics';
import { useSectionTracking } from '@/hooks/useSectionTracking';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';

export const ProcessSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.35 });
  useSectionTracking('process', isInView);

  return (
    <section id="process" ref={ref} className="bg-muted py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="Process"
            title="От заявки до результата"
            description="Показываем, что будет происходить после первого контакта. Чем прозрачнее процесс, тем ниже трение и выше доверие."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.1}>
              <article className="relative h-full rounded-lg border border-border bg-base p-8 sm:p-10">
                {index < steps.length - 1 ? (
                  <div
                    className="absolute left-[calc(50%+2.5rem)] right-[-1.5rem] top-[4rem] hidden h-px bg-border lg:block"
                    aria-hidden
                  />
                ) : null}
                <div className="relative z-10">
                  <div className="inline-flex bg-base pr-4">
                    <p className="font-display text-5xl font-bold text-accent">{`0${index + 1}`}</p>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-text">{step.title}</h3>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-subdued">
                    {step.term}
                  </p>
                  <p className="mt-5 text-base leading-7 text-subdued">{step.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 rounded-lg border border-border bg-base p-8 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">
                Первый аудит бесплатно
              </p>
              <h3 className="mt-4 font-display text-3xl font-bold text-text">
                Готовы начать? Соберём картину роста до запуска.
              </h3>
            </div>
            <Button
              href="#contact"
              onClick={() => {
                scrollToSection('contact');
                trackCtaClick('process_cta');
              }}
              className="gap-2"
            >
              Получить аудит
              <ArrowUpRight size={18} />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
