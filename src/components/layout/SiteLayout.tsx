import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { Header } from '@/components/layout/Header';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { initAnalytics, trackScrollDepth } from '@/lib/analytics';
import { getScrollDepth } from '@/lib/scroll';
import { setScrollState } from '@/features/ui/uiSlice';

export const SiteLayout = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();

  useEffect(() => {
    initAnalytics();

    const onScroll = () => {
      const depth = getScrollDepth();
      trackScrollDepth(depth);
      dispatch(
        setScrollState({
          isScrolled: window.scrollY > 12,
          showBackToTop: depth >= 50,
        }),
      );
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dispatch]);

  useEffect(() => {
    if (location.hash) {
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.hash]);

  return (
    <div className="bg-base text-text">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
};
