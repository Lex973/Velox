import { ContactSection } from '@/components/sections/ContactSection';
import { PageHero } from '@/components/ui/PageHero';

export const ContactPage = () => (
  <>
    <PageHero
      eyebrow="Contact"
      title="Оставьте заявку или напишите в Telegram"
      description="Форма уже готова к подключению backend/API endpoint, consent, антиспаму и thank-you flow. Пока боевой endpoint можно задать через env."
    />
    <ContactSection standalone />
  </>
);
