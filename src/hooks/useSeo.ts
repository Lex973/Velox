import { useEffect } from 'react';

const DEFAULT_TITLE = 'Velox — Performance-маркетинг для tech-компаний';
const DEFAULT_DESCRIPTION =
  'Velox помогает tech-компаниям расти через performance-маркетинг, SEO, аналитику и CRO. Быстрый старт, прозрачные метрики и понятный процесс.';

type SeoProps = {
  title: string;
  description?: string;
};

export const useSeo = ({ title, description }: SeoProps) => {
  useEffect(() => {
    document.title = title;

    const metaDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDescription && description) {
      metaDescription.content = description;
    }

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.content = title;
    }

    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription && description) {
      ogDescription.content = description;
    }

    return () => {
      document.title = DEFAULT_TITLE;
      if (metaDescription) {
        metaDescription.content = DEFAULT_DESCRIPTION;
      }
      if (ogTitle) {
        ogTitle.content = DEFAULT_TITLE;
      }
      if (ogDescription) {
        ogDescription.content = DEFAULT_DESCRIPTION;
      }
    };
  }, [title, description]);
};
