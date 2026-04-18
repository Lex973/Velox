import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { cases } from '@/lib/content';
import { scrollToSection } from '@/lib/scroll';
import { trackCtaClick } from '@/lib/analytics';
import { useSectionTracking } from '@/hooks/useSectionTracking';
import { AnimatedStat } from '@/components/ui/AnimatedStat';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';

export const CasesSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.3 });
  useSectionTracking('cases', isInView);

  return (
    <section id="cases" ref={ref} className="bg-muted py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="Cases"
            title="Результаты, а не обещания"
            description="Каждый кейс показывает одну вещь: мы не оптимизируем рекламный кабинет в вакууме, мы оптимизируем рост бизнеса."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 xl:grid-cols-3">
          {cases.map((item, index) => (
            <Reveal key={item.tag} delay={index * 0.1}>
              <article className="flex h-full flex-col rounded-lg border border-border bg-base p-8 sm:p-10">
                <div className="inline-flex w-fit rounded-full border border-border bg-muted px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-subdued">
                  {item.tag}
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-text">{item.task}</h3>
                <p className="mt-4 min-h-[84px] text-base leading-7 text-subdued">{item.tools}</p>
                <div className="mt-8 flex flex-1 flex-col border-y border-border py-8">
                  <div className="grid flex-1 gap-6 sm:grid-cols-3 xl:grid-cols-1">
                    {item.results.map((result) => (
                      <div key={result.label} className="flex h-full flex-col justify-start">
                        <AnimatedStat
                          value={result.value}
                          prefix={result.prefix}
                          suffix={result.suffix}
                          label={result.label}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-subdued">
                  Период работы: {item.period}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10">
          <Button
            href="#contact"
            onClick={() => {
              scrollToSection('contact');
              trackCtaClick('cases_cta');
            }}
          >
            Хочу такой же результат
          </Button>
        </Reveal>
      </Container>
    </section>
  );
};
