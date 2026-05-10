import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CONSENT_KEY = 'velox_cookie_consent';

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      const timer = window.setTimeout(() => setIsVisible(true), 2000);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    setIsVisible(false);
  };

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="fixed bottom-20 left-4 right-4 z-50 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm"
          role="dialog"
          aria-label="Согласие на обработку cookies"
        >
          <div className="rounded-lg border border-border bg-base p-5 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm leading-6 text-text">
                Мы используем cookies для аналитики и улучшения сайта. Ваши данные защищены
                согласно{' '}
                <a
                  href="/privacy"
                  className="font-medium text-text underline underline-offset-2 hover:text-subdued"
                >
                  политике конфиденциальности
                </a>
                .
              </p>
              <button
                type="button"
                onClick={decline}
                className="shrink-0 rounded p-0.5 text-subdued transition-colors hover:text-text"
                aria-label="Закрыть"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={accept}
                className="flex-1 rounded bg-accent px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-accentHover"
              >
                Принять
              </button>
              <button
                type="button"
                onClick={decline}
                className="flex-1 rounded border border-border px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-muted"
              >
                Отклонить
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
