import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export const ThankYouPage = () => (
  <section className="bg-base pt-32 sm:pt-36 lg:pt-40">
    <Container className="pb-20 sm:pb-24 lg:pb-32">
      <div className="mx-auto max-w-3xl rounded-lg border border-border bg-muted p-10 text-center">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 size={32} />
        </div>
        <h1 className="mt-6 font-display text-4xl font-bold text-text">Спасибо, заявка принята</h1>
        <p className="mt-4 text-base leading-7 text-subdued">
          Мы свяжемся с вами в течение 2 часов. Если вопрос срочный, можно сразу написать в Telegram
          {' '}
          <span className="font-medium text-text">@velox_growth</span>.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/audit">Перейти к аудиту</Button>
          <Button to="/" variant="secondary">
            Вернуться на главную
          </Button>
        </div>
      </div>
    </Container>
  </section>
);
