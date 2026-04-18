import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';

export const AuditPage = () => (
  <>
    <PageHero
      eyebrow="Audit"
      title="Страница под бесплатный аудит как отдельная точка входа"
      description="Это уже правильнее, чем вести любой трафик на один и тот же экран. Дальше сюда можно добавлять аудит-опросник, калькуляторы и gated assets."
      aside={
        <div className="rounded-lg border border-border bg-muted p-6">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-base">
            <ShieldCheck size={22} className="text-accent" />
          </div>
          <p className="mt-4 text-base leading-7 text-text">
            На текущем этапе это промежуточная посадочная. Следующий шаг — встроенный аудит-опросник.
          </p>
        </div>
      }
    />
    <section className="bg-muted py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="rounded-lg border border-border bg-base p-8 sm:p-10">
            <h2 className="font-display text-3xl font-bold text-text">Что уже можно улучшить на следующем шаге</h2>
            <ul className="mt-6 space-y-3 text-base leading-7 text-subdued">
              <li>Добавить аудит-опросник с ветвлением по модели бизнеса.</li>
              <li>Собирать ответы в CRM и Telegram через backend endpoint.</li>
              <li>После отправки переводить пользователя в отдельный thank-you flow.</li>
            </ul>
            <div className="mt-8">
              <Button to="/contact">Перейти к заявке</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  </>
);
