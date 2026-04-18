export type LeadFormValues = {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
  consent: boolean;
  website: string;
};

export type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>;

export const initialLeadFormValues: LeadFormValues = {
  name: '',
  email: '',
  company: '',
  budget: '',
  message: '',
  consent: false,
  website: '',
};

export const validateField = (field: keyof LeadFormValues, value: string | boolean): string => {
  if (field === 'message' || field === 'website') {
    return '';
  }

  if (field === 'consent') {
    return value ? '' : 'Нужно согласие на обработку данных';
  }

  if (typeof value === 'string' && !value.trim()) {
    return 'Поле обязательно для заполнения';
  }

  if (field === 'email') {
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value));
    return isValidEmail ? '' : 'Введите корректный email';
  }

  return '';
};

export const validateForm = (values: LeadFormValues): LeadFormErrors =>
  (Object.keys(values) as Array<keyof LeadFormValues>).reduce<LeadFormErrors>((accumulator, key) => {
    const error = validateField(key, values[key]);
    if (error) {
      accumulator[key] = error;
    }
    return accumulator;
  }, {});

export const submitLeadRequest = async (values: LeadFormValues) => {
  const endpoint = import.meta.env.VITE_FORM_API_ENDPOINT ?? import.meta.env.VITE_FORMSPREE_ENDPOINT;

  if (values.website.trim()) {
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    return { ok: true };
  }

  const payload = {
    ...values,
    source: window.location.pathname,
    submittedAt: new Date().toISOString(),
  };

  if (!endpoint) {
    await new Promise((resolve) => window.setTimeout(resolve, 1100));
    return { ok: true };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Не удалось отправить заявку. Попробуйте ещё раз.');
  }

  return response.json();
};
