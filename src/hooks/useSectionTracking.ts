import { useEffect } from 'react';
import { trackSectionView } from '@/lib/analytics';
import type { SectionId } from '@/lib/content';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setActiveSection } from '@/features/ui/uiSlice';

export const useSectionTracking = (sectionId: SectionId, isInView: boolean) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isInView) {
      return;
    }

    dispatch(setActiveSection(sectionId));
    trackSectionView(sectionId);
  }, [dispatch, isInView, sectionId]);
};
