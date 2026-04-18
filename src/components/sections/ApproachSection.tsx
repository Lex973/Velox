import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { advantages } from '@/lib/content';
import { useSectionTracking } from '@/hooks/useSectionTracking';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';

export const ApproachSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.35 });
  useSectionTracking('approach', isInView);

  return (
    <section id="approach" ref={ref} className="bg-base py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="Why Velox"
            title="Почему нас выбирают tech-компании"
            description="Здесь нет обещаний из брифа любого агентства. Только вещи, которые реально влияют на скорость старта, качество решений и доверие к процессу."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.1}>
                <article className="rounded-lg border border-border bg-muted p-8 sm:p-10">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-border bg-base">
                    <Icon size={26} className="text-accent" />
                  </div>
                  <h3 className="mt-7 font-display text-2xl font-semibold text-text">{item.title}</h3>
                  <p className="mt-4 text-base leading-7 text-subdued">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
