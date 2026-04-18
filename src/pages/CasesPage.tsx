import { caseStudies } from '@/lib/content';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';

export const CasesPage = () => (
  <>
    <PageHero
      eyebrow="Cases"
      title="Кейсы начинают жить как отдельные лендинги, а не короткие карточки"
      description="Разложили кейсы в зачаток полноценной библиотеки: с кратким summary, таймлайном гипотез и отдельным вектором для дальнейшего углубления."
    />

    <section className="bg-muted py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-6">
        {caseStudies.map((item, index) => (
          <Reveal key={item.slug} delay={index * 0.08}>
            <article className="grid gap-8 rounded-lg border border-border bg-base p-8 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div>
                <h2 className="font-display text-3xl font-bold text-text">{item.title}</h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-subdued">{item.summary}</p>
              </div>
              <div className="rounded-lg border border-border bg-muted p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">Timeline</p>
                <ul className="mt-4 space-y-3 text-base leading-7 text-text">
                  {item.timeline.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal className="pt-4">
          <Button to="/audit">Запросить похожий разбор</Button>
        </Reveal>
      </Container>
    </section>
  </>
);
