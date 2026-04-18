import { LoaderCircle, SendHorizontal } from 'lucide-react';
import { useRef, type FormEvent } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { budgetOptions, contactLinks } from '@/lib/content';
import { useSectionTracking } from '@/hooks/useSectionTracking';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import {
  submitLeadForm,
  touchAllFields,
  touchField,
  updateField,
} from '@/features/form/formSlice';
import { validateForm } from '@/lib/form';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';

type ContactSectionProps = {
  standalone?: boolean;
};

export const ContactSection = ({ standalone = false }: ContactSectionProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.25 });
  useSectionTracking('contact', isInView);

  const { values, errors, touched, status, submitError } = useAppSelector((state) => state.form);
  const clientErrors = validateForm(values);
  const isValid = Object.keys(clientErrors).length === 0;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(touchAllFields());

    if (!isValid) {
      return;
    }

    const result = await dispatch(submitLeadForm());

    if (submitLeadForm.fulfilled.match(result)) {
      navigate('/thank-you');
    }
  };

  const inputClassName = (field: keyof typeof values) =>
    [
      'min-h-12 w-full rounded border bg-base px-4 py-3 text-base text-text outline-none transition-colors duration-200 placeholder:text-subdued/70 focus:border-text',
      touched[field] && errors[field] ? 'border-danger' : 'border-border',
    ].join(' ');

  return (
    <section
      id="contact"
      ref={ref}
      className={standalone ? 'bg-base py-16 sm:py-20 lg:py-24' : 'bg-base py-20 sm:py-24 lg:py-32'}
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              {standalone ? (
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">Contact</p>
                  <p className="mt-5 text-base leading-7 text-subdued">
                    Выберите удобный канал связи или оставьте заявку ниже. Форма уже подготовлена под backend,
                    антиспам и отдельный thank-you flow.
                  </p>
                </div>
              ) : (
                <SectionIntro
                  eyebrow="Contact"
                  title="Обсудим ваш рост"
                  description="Оставьте заявку, и мы ответим в течение 2 часов, предложим стратегию под ваш продукт и обозначим, с каких каналов стоит начать."
                />
              )}

              <div className="mt-10 rounded-lg border border-border bg-muted p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-subdued">
                  На связи
                </p>
                <div className="mt-6 space-y-4">
                  {contactLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block text-lg font-medium text-text transition-colors hover:text-subdued"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
                <div className="mt-8 rounded-lg border border-border bg-base p-5">
                  <p className="text-sm font-semibold text-text">Дарья, Growth Lead</p>
                  <p className="mt-2 text-sm leading-6 text-subdued">
                    Поможет быстро понять, какие каналы и метрики стоит брать в работу в первую очередь.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border border-border bg-base p-6 shadow-card sm:p-10">
              <AnimatePresence mode="wait">
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-5"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <input
                    type="text"
                    name="website"
                    value={values.website}
                    onChange={(event) =>
                      dispatch(updateField({ field: 'website', value: event.target.value }))
                    }
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-text">Имя*</span>
                        <input
                          className={inputClassName('name')}
                          type="text"
                          name="name"
                          placeholder="Как к вам обращаться"
                          value={values.name}
                          onChange={(event) =>
                            dispatch(updateField({ field: 'name', value: event.target.value }))
                          }
                          onBlur={() => dispatch(touchField('name'))}
                        />
                        {touched.name && errors.name ? (
                          <span className="mt-2 block text-sm text-danger">{errors.name}</span>
                        ) : null}
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-text">Email*</span>
                        <input
                          className={inputClassName('email')}
                          type="email"
                          name="email"
                          placeholder="name@company.com"
                          value={values.email}
                          onChange={(event) =>
                            dispatch(updateField({ field: 'email', value: event.target.value }))
                          }
                          onBlur={() => dispatch(touchField('email'))}
                        />
                        {touched.email && errors.email ? (
                          <span className="mt-2 block text-sm text-danger">{errors.email}</span>
                        ) : null}
                      </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-text">Компания*</span>
                        <input
                          className={inputClassName('company')}
                          type="text"
                          name="company"
                          placeholder="Название продукта или компании"
                          value={values.company}
                          onChange={(event) =>
                            dispatch(updateField({ field: 'company', value: event.target.value }))
                          }
                          onBlur={() => dispatch(touchField('company'))}
                        />
                        {touched.company && errors.company ? (
                          <span className="mt-2 block text-sm text-danger">{errors.company}</span>
                        ) : null}
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-text">
                          Ежемесячный бюджет*
                        </span>
                        <select
                          className={inputClassName('budget')}
                          name="budget"
                          value={values.budget}
                          onChange={(event) =>
                            dispatch(updateField({ field: 'budget', value: event.target.value }))
                          }
                          onBlur={() => dispatch(touchField('budget'))}
                        >
                          <option value="">Выберите диапазон</option>
                          {budgetOptions
                            .filter(Boolean)
                            .map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                        </select>
                        {touched.budget && errors.budget ? (
                          <span className="mt-2 block text-sm text-danger">{errors.budget}</span>
                        ) : null}
                      </label>
                    </div>

                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-text">Сообщение</span>
                      <textarea
                        className={[inputClassName('message'), 'min-h-32 resize-y'].join(' ')}
                        name="message"
                        placeholder="Коротко опишите задачу, продукт или текущую ситуацию"
                        value={values.message}
                        onChange={(event) =>
                          dispatch(updateField({ field: 'message', value: event.target.value }))
                        }
                        onBlur={() => dispatch(touchField('message'))}
                      />
                    </label>

                    <label className="flex items-start gap-3 rounded-lg border border-border bg-muted px-4 py-4">
                      <input
                        className="mt-1 h-4 w-4 accent-text"
                        type="checkbox"
                        name="consent"
                        checked={values.consent}
                        onChange={(event) =>
                          dispatch(updateField({ field: 'consent', value: event.target.checked }))
                        }
                        onBlur={() => dispatch(touchField('consent'))}
                      />
                      <span className="text-sm leading-6 text-text">
                        Согласен на обработку данных и получение ответа по email или в Telegram.*
                      </span>
                    </label>
                    {touched.consent && errors.consent ? (
                      <span className="block text-sm text-danger">{errors.consent}</span>
                    ) : null}

                    {status === 'error' ? (
                      <p className="rounded border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
                        {submitError}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded bg-accent px-5 py-3 text-sm font-semibold text-text transition-colors duration-200 ease-brand hover:bg-accentHover disabled:cursor-not-allowed disabled:opacity-60"
                      disabled={!isValid || status === 'submitting'}
                    >
                      {status === 'submitting' ? (
                        <>
                          <LoaderCircle size={18} className="animate-spin" />
                          Отправляем...
                        </>
                      ) : (
                        <>
                          Отправить заявку
                          <SendHorizontal size={18} />
                        </>
                      )}
                    </button>

                    <p className="text-sm leading-6 text-subdued">
                      Для production можно подключить backend/API endpoint через `VITE_FORM_API_ENDPOINT`.
                      Временный fallback на `Formspree` сохранён, а поле `website` используется как honeypot-антиспам.
                    </p>
                </motion.form>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
