import { testimonials, trustBlocks } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';

export const AboutPage = () => (
  <>
    <PageHero
      eyebrow="About"
      title="Velox как growth-партнёр, а не просто подрядчик по трафику"
      description="Раздел про подход, deliverables и операционную модель. Здесь дальше логично разворачивать команду, стек, FAQ, процесс и реальные офферы."
    />
    <section className="bg-base py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-6 lg:grid-cols-2">
        {trustBlocks.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <article className="rounded-lg border border-border bg-muted p-8">
              <h2 className="font-display text-2xl font-bold text-text">{item.title}</h2>
              <p className="mt-4 text-base leading-7 text-subdued">{item.description}</p>
            </article>
          </Reveal>
        ))}
      </Container>

      <div className="mt-12 grid gap-6 xl:grid-cols-3 mr-12 ml-12">
        {testimonials.map((item, index) => (
          <Reveal key={item.author} delay={index * 0.08}>
            <article className="rounded-lg border border-border bg-base p-8">
              <p className="text-lg leading-8 text-text">“{item.quote}”</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-subdued">{item.author}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  </>
);
