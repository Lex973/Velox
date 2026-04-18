import { Menu, MessageCircleMore, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { dropdownContacts, pageNavItems } from '@/lib/content';
import { trackCtaClick } from '@/lib/analytics';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { setMobileMenuOpen } from '@/features/ui/uiSlice';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';

export const Header = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const [isWriteMenuOpen, setIsWriteMenuOpen] = useState(false);
  const writeMenuRef = useRef<HTMLDivElement | null>(null);
  const { isMobileMenuOpen, isScrolled } = useAppSelector((state) => state.ui);

  useEffect(() => {
    if (!isWriteMenuOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!writeMenuRef.current?.contains(event.target as Node)) {
        setIsWriteMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsWriteMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isWriteMenuOpen]);

  useEffect(() => {
    setIsWriteMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 border-b border-transparent bg-base/90 backdrop-blur transition-shadow duration-300 ease-brand',
          isScrolled ? 'shadow-header' : '',
        ].join(' ')}
      >
        <Container className="flex min-h-[76px] items-center justify-between gap-4">
          <Link
            to="/"
            className="shrink-0"
            aria-label="Перейти к началу страницы"
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Основная навигация">
            {pageNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={[
                  'text-sm font-medium transition-colors duration-200',
                  location.pathname === item.to ? 'text-text' : 'text-subdued hover:text-text',
                ].join(' ')}
              >
                {item.label}
              </NavLink>
            ))}

            <div ref={writeMenuRef} className="relative">
              <button
                type="button"
                className="inline-flex items-center gap-2 text-sm font-medium text-subdued transition-colors hover:text-text"
                onClick={() => setIsWriteMenuOpen((current) => !current)}
                aria-expanded={isWriteMenuOpen}
              >
                Написать
                <MessageCircleMore size={16} />
              </button>

              <AnimatePresence>
                {isWriteMenuOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-10 w-[320px] rounded-lg border border-border bg-base p-4 shadow-card"
                  >
                    {dropdownContacts.map((item) => (
                      <a
                        key={item.value}
                        href={item.href}
                        className="block rounded-lg px-3 py-3 transition-colors hover:bg-muted"
                        onClick={() => setIsWriteMenuOpen(false)}
                      >
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">
                          {item.label}
                        </p>
                        <p className="mt-1 text-base font-medium text-text">{item.value}</p>
                        <p className="mt-1 text-sm leading-6 text-subdued">{item.description}</p>
                      </a>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </nav>

          <div className="hidden xl:block">
            <Button
              to="/audit"
            >
              Получить аудит
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-border text-text xl:hidden"
            onClick={() => dispatch(setMobileMenuOpen(!isMobileMenuOpen))}
            aria-label={isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </Container>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex bg-text px-5 pt-28 text-base xl:hidden"
          >
            <div className="flex w-full flex-col justify-between pb-8">
              <nav className="flex flex-col gap-7" aria-label="Мобильная навигация">
                {pageNavItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className="text-left font-display text-4xl font-bold text-base"
                    onClick={() => dispatch(setMobileMenuOpen(false))}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="space-y-5">
                <div className="rounded-lg border border-base/10 bg-base/5 p-4 text-base">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-base/60">Написать</p>
                  {dropdownContacts.map((item) => (
                    <a
                      key={item.value}
                      href={item.href}
                      className="mt-4 block"
                      onClick={() => dispatch(setMobileMenuOpen(false))}
                    >
                      <p className="font-medium">{item.value}</p>
                      <p className="mt-1 text-sm leading-6 text-base/70">{item.description}</p>
                    </a>
                  ))}
                </div>

                <Button
                  fullWidth
                  to="/audit"
                  onClick={() => {
                    dispatch(setMobileMenuOpen(false));
                    trackCtaClick('mobile_menu_cta');
                  }}
                >
                  Получить аудит
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
