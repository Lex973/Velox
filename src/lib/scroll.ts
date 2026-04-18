export const scrollToSection = (sectionId: string) => {
  const target = document.getElementById(sectionId);
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export const getScrollDepth = () => {
  const scrollTop = window.scrollY;
  const viewport = window.innerHeight;
  const height = document.documentElement.scrollHeight - viewport;

  if (height <= 0) {
    return 100;
  }

  return Math.min(100, Math.round((scrollTop / height) * 100));
};
