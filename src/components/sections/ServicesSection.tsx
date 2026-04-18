import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { serviceAddons, services } from '@/lib/content';
import { scrollToSection } from '@/lib/scroll';
import { trackCtaClick } from '@/lib/analytics';
import { useSectionTracking } from '@/hooks/useSectionTracking';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { Button } from '@/components/ui/Button';

export const ServicesSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.35 });
  useSectionTracking('services', isInView);

  return (
    <section id="services" ref={ref} className="bg-base py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="Services"
            title="Полный стек performance-инструментов"
            description="Каждый сервис закрывает конкретную бизнес-задачу: масштабировать спрос, снизить CAC, улучшить окупаемость и убрать слепые зоны в аналитике."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.1}>
                <article className="group flex h-full flex-col rounded-lg border border-border bg-base p-8 transition-all duration-300 ease-brand hover:-translate-y-1 hover:shadow-card sm:p-10">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-border bg-muted">
                    <Icon size={26} className="text-text" />
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-semibold text-text">{service.title}</h3>
                  <p className="mt-4 text-base leading-7 text-subdued">{service.description}</p>
                  <p className="mt-6 font-display text-2xl font-bold text-accent">{service.metric}</p>
                  <button
                    type="button"
                    className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-text transition-colors hover:text-subdued"
                    onClick={() => {
                      scrollToSection('contact');
                      trackCtaClick(`service_${index + 1}_more`);
                    }}
                  >
                    Подробнее
                    <ArrowUpRight size={18} />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15} className="mt-10">
          <div className="mb-8 rounded-lg border border-border bg-muted p-6 sm:p-8">
            {serviceAddons.map((addon) => {
              const Icon = addon.icon;
              return (
                <div key={addon.title} className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-base">
                      <Icon size={22} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-text">{addon.title}</h3>
                      <p className="mt-2 max-w-3xl text-base leading-7 text-subdued">{addon.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <Button
            href="#contact"
            onClick={() => {
              scrollToSection('contact');
              trackCtaClick('services_cta');
            }}
          >
            Обсудить задачу
          </Button>
        </Reveal>
      </Container>
    </section>
  );
};
