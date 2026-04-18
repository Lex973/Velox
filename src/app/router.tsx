import { Suspense, lazy, type ReactElement } from 'react';
import { Navigate, createBrowserRouter } from 'react-router-dom';
import { SiteLayout } from '@/components/layout/SiteLayout';

const HomePage = lazy(() => import('@/pages/HomePage').then((module) => ({ default: module.HomePage })));
const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((module) => ({ default: module.ServicesPage })),
);
const CasesPage = lazy(() =>
  import('@/pages/CasesPage').then((module) => ({ default: module.CasesPage })),
);
const IndustriesPage = lazy(() =>
  import('@/pages/IndustriesPage').then((module) => ({ default: module.IndustriesPage })),
);
const BlogPage = lazy(() => import('@/pages/BlogPage').then((module) => ({ default: module.BlogPage })));
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((module) => ({ default: module.AboutPage })),
);
const AuditPage = lazy(() => import('@/pages/AuditPage').then((module) => ({ default: module.AuditPage })));
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((module) => ({ default: module.ContactPage })),
);
const ThankYouPage = lazy(() =>
  import('@/pages/ThankYouPage').then((module) => ({ default: module.ThankYouPage })),
);

const withSuspense = (element: ReactElement) => (
  <Suspense fallback={<div className="min-h-screen bg-base" />}>{element}</Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SiteLayout />,
    children: [
      {
        index: true,
        element: withSuspense(<HomePage />),
      },
      {
        path: 'services',
        element: withSuspense(<ServicesPage />),
      },
      {
        path: 'cases',
        element: withSuspense(<CasesPage />),
      },
      {
        path: 'industries',
        element: withSuspense(<IndustriesPage />),
      },
      {
        path: 'blog',
        element: withSuspense(<BlogPage />),
      },
      {
        path: 'about',
        element: withSuspense(<AboutPage />),
      },
      {
        path: 'audit',
        element: withSuspense(<AuditPage />),
      },
      {
        path: 'contact',
        element: withSuspense(<ContactPage />),
      },
      {
        path: 'thank-you',
        element: withSuspense(<ThankYouPage />),
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
