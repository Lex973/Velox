import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { testimonials, trustBlocks, faqItems } from '@/lib/content';
import { useSectionTracking } from '@/hooks/useSectionTracking';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';

export const ProofSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.25 });
  useSectionTracking('proof', isInView);

  return (
    <section id="proof" ref={ref} className="bg-base py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="Trust"
            title="Сайт должен продавать не обещания, а уверенность в процессе"
            description="Добавили слой доверия, которого не хватало в первой версии: кто работает, что получает клиент, какими инструментами всё поддерживается и как выглядит результат в операционке."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {trustBlocks.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="flex h-full flex-col rounded-lg border border-border bg-muted p-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-base">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-text">{item.title}</h3>
                  <p className="mt-4 text-base leading-7 text-subdued">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 grid gap-6 xl:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.author} delay={index * 0.08}>
              <blockquote className="flex h-full flex-col rounded-lg border border-border bg-base p-8">
                <p className="text-lg leading-8 text-text">“{item.quote}”</p>
                <footer className="mt-auto pt-8 text-sm font-semibold uppercase tracking-[0.18em] text-subdued">
                  {item.author}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export const FaqSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.25 });
  useSectionTracking('faq', isInView);

  return (
    <section id="faq" ref={ref} className="bg-muted py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="FAQ"
            title="Важные вопросы до старта"
            description="Оставили только те вопросы, которые реально влияют на решение: скорость запуска, формат работы, Telegram-оповещения и требования к онбордингу."
          />
        </Reveal>

        <div className="mt-14 space-y-4">
          {faqItems.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.06}>
              <article className="rounded-lg border border-border bg-base p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-text">{item.question}</h3>
                <p className="mt-4 max-w-4xl text-base leading-7 text-subdued">{item.answer}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
