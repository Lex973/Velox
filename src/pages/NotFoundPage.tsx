import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useSeo } from '@/hooks/useSeo';

export const NotFoundPage = () => {
  useSeo({
    title: '404 — Страница не найдена | Velox',
    description: 'Страница не найдена. Вернитесь на главную или свяжитесь с нами.',
  });

  return (
    <section className="bg-base pt-32 sm:pt-36 lg:pt-40">
      <Container className="pb-20 sm:pb-24 lg:pb-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-[9rem] font-bold leading-none text-accent sm:text-[12rem]">
            404
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-text sm:text-5xl">
            Страница не найдена
          </h1>
          <p className="mt-5 text-base leading-7 text-subdued">
            Возможно, страница была перемещена или удалена. Попробуйте вернуться на главную или
            воспользуйтесь навигацией выше.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/">На главную</Button>
            <Button to="/contact" variant="secondary">
              Связаться с нами
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
