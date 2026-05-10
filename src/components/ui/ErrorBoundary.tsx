import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
};

type State = {
  hasError: boolean;
  error?: Error;
};

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <section className="bg-base pt-32 sm:pt-36 lg:pt-40">
          <Container className="pb-20 sm:pb-24">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-display text-[6rem] font-bold leading-none text-accent">!</p>
              <h1 className="mt-4 font-display text-4xl font-bold text-text">Что-то пошло не так</h1>
              <p className="mt-4 text-base leading-7 text-subdued">
                Произошла неожиданная ошибка. Попробуйте обновить страницу или вернитесь на главную.
              </p>
              {this.state.error ? (
                <pre className="mx-auto mt-6 max-w-xl overflow-x-auto rounded-lg border border-border bg-muted px-4 py-3 text-left text-xs text-subdued">
                  {this.state.error.message}
                </pre>
              ) : null}
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button onClick={() => window.location.reload()}>Обновить страницу</Button>
                <Button to="/" variant="secondary">На главную</Button>
              </div>
            </div>
          </Container>
        </section>
      );
    }

    return this.props.children;
  }
}
