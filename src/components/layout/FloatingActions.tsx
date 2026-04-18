import { ArrowUpRight, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/hooks/useAppSelector';
import { trackCtaClick } from '@/lib/analytics';
import { scrollToSection } from '@/lib/scroll';

export const FloatingActions = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showBackToTop } = useAppSelector((state) => state.ui);
  const isHomePage = location.pathname === '/';

  return (
    <>
      <div className="fixed inset-x-4 bottom-4 z-30 sm:bottom-6 lg:hidden">
        <button
          type="button"
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded bg-accent px-5 text-sm font-semibold text-text shadow-card"
          onClick={() => {
            if (isHomePage) {
              scrollToSection('contact');
            } else {
              navigate('/contact');
            }
            trackCtaClick('mobile_sticky_cta');
          }}
        >
          Оставить заявку
          <ArrowUpRight size={18} />
        </button>
      </div>

      <AnimatePresence>
        {showBackToTop ? (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-base text-text shadow-card sm:right-6 sm:bottom-6"
            onClick={() => {
              if (isHomePage) {
                scrollToSection('hero');
              } else {
                navigate('/');
              }
            }}
            aria-label="Наверх"
          >
            <ChevronUp size={20} />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
};
