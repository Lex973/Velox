import { industries } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';

export const IndustriesPage = () => (
  <>
    <PageHero
      eyebrow="Industries"
      title="Индустрии, для которых growth работает по-разному"
      description="Эта страница задаёт каркас для SEO и дальнейшего роста по нишам: что важно для SaaS, EdTech, IT-services и mobile-продуктов."
    />
    <section className="bg-base py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-6 md:grid-cols-2">
        {industries.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <article className="flex h-full flex-col rounded-lg border border-border bg-muted p-8">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-border bg-base">
                <item.icon size={24} className="text-accent" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-bold text-text">{item.title}</h2>
              <p className="mt-4 text-base leading-7 text-subdued">{item.description}</p>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  </>
);
