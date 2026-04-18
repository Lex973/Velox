import { ArrowUpRight } from 'lucide-react';
import { detailedServices, serviceAddons } from '@/lib/content';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';

export const ServicesPage = () => (
  <>
    <PageHero
      eyebrow="Services"
      title="Полноценные страницы услуг вместо общих карточек"
      description="Разворачиваем каждое направление в понятный сервис: для кого подходит, когда не подходит, какие KPI ведём и какой тип результата ожидаем."
      aside={
        <div className="rounded-lg border border-border bg-muted p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">CTA</p>
          <p className="mt-3 text-base leading-7 text-text">
            Нужен аудит каналов и карта роста? Перейдите в раздел аудита и оставьте вводные.
          </p>
        </div>
      }
    />

    <section className="bg-base py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-6">
          {detailedServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <article className="grid gap-6 rounded-lg border border-border bg-base p-8 lg:grid-cols-[96px_minmax(0,1fr)_280px] lg:items-start">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-border bg-muted">
                    <Icon size={28} className="text-text" />
                  </div>
                  <div>
                    <h2 className="font-display text-3xl font-bold text-text">{service.title}</h2>
                    <p className="mt-4 text-base leading-7 text-subdued">{service.when}</p>
                    <div className="mt-6 grid gap-4 lg:grid-cols-2">
                      <div className="rounded-lg border border-border bg-muted p-5">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">Для кого</p>
                        <p className="mt-3 text-base leading-7 text-text">{service.audience}</p>
                      </div>
                      <div className="rounded-lg border border-border bg-muted p-5">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">Когда не подходит</p>
                        <p className="mt-3 text-base leading-7 text-text">{service.notFit}</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-border bg-muted p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">KPI</p>
                    <ul className="mt-4 space-y-3 text-base leading-7 text-text">
                      {service.kpi.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10">
          <div className="rounded-lg border border-border bg-muted p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">Add-on</p>
            {serviceAddons.map((addon) => (
              <div key={addon.title} className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-base">
                    <addon.icon size={22} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-text">{addon.title}</h3>
                    <p className="mt-2 max-w-3xl text-base leading-7 text-subdued">{addon.description}</p>
                  </div>
                </div>
                <Button to="/contact" className="gap-2">
                  Подключить оповещения
                  <ArrowUpRight size={18} />
                </Button>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  </>
);
