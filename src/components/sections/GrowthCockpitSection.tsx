import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';

export const GrowthCockpitSection = () => (
  <section className="bg-muted py-16 sm:py-20 lg:py-24">
    <Container>
      <Reveal>
        <SectionIntro
          eyebrow="Growth cockpit"
          title="Дашборд как отдельный смысловой блок, а не помеха hero"
          description="Вынесли data-heavy карточку ниже первого экрана, чтобы главный оффер читался сразу, а визуальный блок работал как доказательство подхода, а не спорил с заголовком."
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-12">
        <div className="relative mx-auto w-full max-w-[1120px] rounded-[28px] border border-border bg-base p-4 shadow-card sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_#111111_1px,_transparent_0)] bg-[size:24px_24px] opacity-[0.05]" />
          <div className="relative overflow-hidden rounded-[22px] border border-border bg-base p-5 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-subdued">Growth cockpit</p>
                <h3 className="mt-2 font-display text-3xl font-bold text-text sm:text-4xl">
                  Tech revenue dashboard
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-subdued">
                  Здесь позже логично разворачивать фильтры, сценарии роста, сегменты и benchmark widgets из
                  этапа 3, но уже сейчас блок не ломает hero и остаётся читаемым на всех ширинах.
                </p>
              </div>
              <div className="rounded-full border border-border bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-text">
                Live preview
              </div>
            </div>

            <div className="mt-6 grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)]">
              <div className="grid gap-4">
                <div className="rounded-2xl border border-border bg-muted p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-subdued">ROAS</p>
                  <p className="mt-3 font-display text-4xl font-bold text-text sm:text-5xl">340%</p>
                  <p className="mt-2 text-sm leading-6 text-subdued">Платный трафик по SQL-сегментам</p>
                </div>
                <div className="rounded-2xl border border-border bg-text p-5 text-base">
                  <p className="text-xs uppercase tracking-[0.18em] text-base/70">CAC</p>
                  <p className="mt-3 font-display text-4xl font-bold sm:text-5xl">-38%</p>
                  <p className="mt-2 text-sm leading-6 text-base/70">Снижение стоимости клиента</p>
                </div>
              </div>

              <div className="rounded-2xl border border-border p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-subdued">Growth signal</p>
                    <p className="mt-2 text-sm leading-6 text-subdued">Payback visibility и динамика эффективности по неделям</p>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-subdued">Weeks 1–7</p>
                </div>

                <div className="mt-8 flex h-[240px] items-end justify-between gap-3 sm:h-[280px]">
                  {[42, 58, 55, 72, 81, 76, 92].map((height, index) => (
                    <motion.div
                      key={height}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: index * 0.06 }}
                      className="w-full rounded-t-full bg-accent"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  </section>
);
