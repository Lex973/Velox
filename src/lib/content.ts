import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  BarChart3,
  BellRing,
  Binary,
  BookOpenText,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  ChartColumn,
  FileSpreadsheet,
  Gauge,
  Globe,
  LifeBuoy,
  LineChart,
  MessageCircleMore,
  Search,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';

export type SectionId =
  | 'hero'
  | 'services'
  | 'cases'
  | 'approach'
  | 'process'
  | 'proof'
  | 'faq'
  | 'contact';

export const homeNavItems: Array<{ id: Exclude<SectionId, 'hero'>; label: string }> = [
  { id: 'services', label: 'Услуги' },
  { id: 'cases', label: 'Кейсы' },
  { id: 'process', label: 'Процесс' },
  { id: 'contact', label: 'Контакты' },
];

export const pageNavItems = [
  { to: '/services', label: 'Услуги' },
  { to: '/cases', label: 'Кейсы' },
  { to: '/industries', label: 'Индустрии' },
  { to: '/blog', label: 'Блог' },
  { to: '/about', label: 'О нас' },
  { to: '/contact', label: 'Контакты' },
] as const;

export const dropdownContacts = [
  {
    label: 'Telegram',
    value: '@velox_growth',
    href: 'https://t.me/velox_growth',
    description: 'Пишите напрямую в Telegram, если нужно быстро обсудить задачу.',
  },
  {
    label: 'Email',
    value: 'hello@velox-growth.ru',
    href: 'mailto:hello@velox-growth.ru',
    description: 'Подходит для брифов, вводных и длинных описаний проекта.',
  },
] as const;

export const heroMetrics = [
  { value: 340, prefix: '+', suffix: '%', label: 'ROAS за 3 месяца' },
  { value: 48, prefix: '', suffix: '', label: 'tech-клиентов в фокусе' },
  { value: 14, prefix: '', suffix: ' дней', label: 'до первых сигналов роста' },
] as const;

export const services: Array<{
  title: string;
  description: string;
  metric: string;
  icon: LucideIcon;
}> = [
  {
    title: 'Таргетированная реклама',
    description:
      'Запускаем и оптимизируем кампании в VK, Telegram Ads и Meta с фокусом на быстрый тест гипотез и прозрачный ROAS.',
    metric: 'Средний ROAS клиентов 280%',
    icon: Target,
  },
  {
    title: 'Контекстная реклама',
    description:
      'Строим поиск и performance-воронки в Яндекс Директ и Google Ads там, где канал доступен и экономически оправдан.',
    metric: '-40% CPL за первые 60 дней',
    icon: Search,
  },
  {
    title: 'SEO для tech-продуктов',
    description:
      'Делаем технический аудит, контентную стратегию и линкбилдинг, которые работают на продуктовый спрос и inbound pipeline.',
    metric: '+180% органического трафика за 6 месяцев',
    icon: LineChart,
  },
  {
    title: 'Аналитика и CRO',
    description:
      'Настраиваем сквозную аналитику, тестируем воронку и убираем узкие места, которые режут конверсию в оплату.',
    metric: '+25% конверсии в оплату',
    icon: ChartColumn,
  },
] as const;

export const serviceAddons = [
  {
    title: 'Telegram-бот с оповещениями',
    description:
      'Подключаем Telegram-бота для алертов по CPL, расходу, лидам, аномалиям в воронке и weekly-резюме для команды.',
    icon: BellRing,
  },
] as const;

export const detailedServices = [
  {
    title: 'Paid acquisition для SaaS и стартапов',
    audience: 'Growth-команды, B2B SaaS, IT-сервисы, EdTech',
    when: 'Когда нужно быстро проверить каналы и не потерять контроль над CAC.',
    notFit: 'Не подойдёт, если продукт ещё не прошёл первичную валидацию спроса.',
    kpi: ['CAC', 'ROAS', 'SQL volume', 'Payback period'],
    icon: Target,
  },
  {
    title: 'SEO и inbound pipeline',
    audience: 'Компании с длинным циклом сделки и продуктовым спросом',
    when: 'Когда нужно снижать зависимость от платного трафика и строить устойчивый inbound.',
    notFit: 'Не подойдёт, если нужен исключительно моментальный всплеск лидов.',
    kpi: ['Organic sessions', 'Top-10 keywords', 'Demo requests', 'Pipeline influence'],
    icon: LineChart,
  },
  {
    title: 'Аналитика, CRO и эксперименты',
    audience: 'Команды с рекламным бюджетом и продуктовой аналитикой',
    when: 'Когда трафик уже идёт, но воронка не выдерживает масштаб.',
    notFit: 'Не подойдёт, если данных пока недостаточно для принятия решений.',
    kpi: ['CVR to paid', 'Retention', 'Experiment win rate', 'Attribution quality'],
    icon: BrainCircuit,
  },
  {
    title: 'Dashboards и Telegram alerts',
    audience: 'Founders, CMO, Head of Growth, sales-ops',
    when: 'Когда нужен контроль показателей без ежедневного ручного мониторинга.',
    notFit: 'Не подойдёт, если команда пока не определила набор опорных KPI.',
    kpi: ['Alert response time', 'Budget pacing', 'Lead quality', 'Weekly report coverage'],
    icon: BellRing,
  },
] as const;

export const cases: Array<{
  tag: string;
  task: string;
  tools: string;
  period: string;
  results: Array<{ value: number; prefix?: string; suffix?: string; label: string }>;
}> = [
  {
    tag: 'EdTech',
    task: 'Снизить CAC и масштабировать привлечение без потери качества лидов.',
    tools: 'VK Ads, Яндекс Директ, unit-экономика по сегментам',
    period: '4 месяца',
    results: [
      { value: 38, prefix: '-', suffix: '%', label: 'CAC' },
      { value: 3, prefix: '×', suffix: '', label: 'лидов' },
      { value: 4, prefix: '', suffix: ' мес', label: 'до масштаба' },
    ],
  },
  {
    tag: 'SaaS',
    task: 'Выстроить органический спрос с нуля и снизить зависимость от платного трафика.',
    tools: 'SEO, контент-маркетинг, технический аудит',
    period: '6 месяцев',
    results: [
      { value: 220, prefix: '+', suffix: '%', label: 'органики' },
      { value: 40, prefix: '', suffix: '', label: 'ключей в топ-3' },
      { value: 6, prefix: '', suffix: ' мес', label: 'горизонт роста' },
    ],
  },
  {
    tag: 'Mobile',
    task: 'Снизить CPI и поднять retention без разгона мусорного трафика.',
    tools: 'Таргет, аналитика, CRO, событийные сегменты',
    period: '3 месяца',
    results: [
      { value: 45, prefix: '-', suffix: '%', label: 'CPI' },
      { value: 22, prefix: '+', suffix: '%', label: 'retention D7' },
      { value: 3, prefix: '', suffix: ' мес', label: 'цикл оптимизации' },
    ],
  },
] as const;

export const caseStudies = [
  {
    slug: 'edtech-scale',
    title: 'EdTech: как снизили CAC на 38% и увеличили поток лидов в 3 раза',
    summary: 'Перестроили медиасплит, убрали неэффективные креативы и перевели отчётность в единый growth dashboard.',
    timeline: ['Аудит кабинетов и событий', 'Ресборка офферов', 'Новая структура кампаний', 'Еженедельный backlog гипотез'],
  },
  {
    slug: 'saas-seo-engine',
    title: 'B2B SaaS: с нуля до +220% органики и 40 запросов в топ-3',
    summary: 'Запустили контент-движок, технический SEO backlog и построили связку статей с demo intent.',
    timeline: ['Keyword map', 'Content hub', 'Technical fixes', 'Pipeline attribution'],
  },
  {
    slug: 'mobile-retention-loop',
    title: 'Mobile app: -45% CPI и +22% retention D7 без перегрева рекламного бюджета',
    summary: 'Соединили acquisition, post-install аналитику и CRO, чтобы трафик рос без просадки по качеству.',
    timeline: ['Сегментация', 'Deep links', 'A/B-tests', 'Retention alerts'],
  },
] as const;

export const advantages: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: 'Только tech-сектор',
    description:
      'Понимаем продуктовые циклы, B2B-сделки, SaaS-метрики и не тратим спринты на базовый онбординг.',
    icon: Binary,
  },
  {
    title: 'Прозрачная аналитика',
    description: 'Каждый рубль и каждое действие видны в дашборде: от клика до выручки и payback period.',
    icon: BarChart3,
  },
  {
    title: 'Старт за 2 недели',
    description:
      'Без затяжных пресейлов и месяцев “погружения”: сразу собираем данные, запускаем тесты и даём первые выводы.',
    icon: Gauge,
  },
  {
    title: 'Оптимизация по unit-экономике',
    description:
      'Смотрим на CAC, LTV, churn и MRR, а не упираемся в vanity-метрики вроде CTR ради CTR.',
    icon: BrainCircuit,
  },
] as const;

export const steps: Array<{
  title: string;
  description: string;
  term: string;
}> = [
  {
    title: 'Аудит',
    description: 'Проверяем текущие каналы, аналитику, данные по воронке и конкурентное поле.',
    term: '3–5 дней',
  },
  {
    title: 'Стратегия',
    description: 'Собираем performance-план, медиасплит и прогноз по ключевым метрикам.',
    term: '2–3 дня',
  },
  {
    title: 'Запуск',
    description: 'Настраиваем кабинеты, аналитику и дашборды. Первые результаты видны уже на 2-й неделе.',
    term: 'до 14 дней',
  },
  {
    title: 'Оптимизация',
    description: 'Еженедельно масштабируем рабочие гипотезы и выключаем то, что не бьётся с экономикой.',
    term: 'еженедельно',
  },
] as const;

export const trustBlocks = [
  {
    title: 'Кто отвечает за рост',
    description: 'В проект входит growth lead, performance specialist, analyst и content/SEO owner без размытой ответственности.',
    icon: Users,
  },
  {
    title: 'Что получает клиент',
    description: 'Dashboards, backlog гипотез, weekly reports, статус экспериментов и понятный список deliverables на каждый цикл.',
    icon: FileSpreadsheet,
  },
  {
    title: 'Чем работаем',
    description: 'GA4, Яндекс Метрика, Looker Studio, Amplitude, CRM, call tracking, AI-assisted research и Telegram alerts.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Как страхуем риски',
    description: 'Не обещаем магию, а фиксируем гипотезы, ограничения, критерии отключения канала и пороги по экономике.',
    icon: ShieldCheck,
  },
] as const;

export const testimonials = [
  {
    author: 'Мария, VP Marketing, B2B SaaS',
    quote: 'Velox не продавали красивые отчёты. Они сразу показали, какие гипотезы масштабировать, а какие остановить.',
  },
  {
    author: 'Илья, Co-founder, EdTech startup',
    quote: 'За первые недели у нас появился прозрачный growth dashboard и понятный план, что делать с CAC и retention.',
  },
  {
    author: 'Андрей, Head of Growth, Mobile app',
    quote: 'Самое ценное — Telegram-оповещения и weekly reports. Команда стала реагировать на аномалии в тот же день.',
  },
] as const;

export const faqItems = [
  {
    question: 'Сколько времени занимает старт?',
    answer: 'Обычно от первой заявки до запуска первых гипотез проходит до 14 дней, если доступны доступы и вводные по продукту.',
  },
  {
    question: 'Можно ли подключить Telegram-бота под наши KPI?',
    answer: 'Да. Мы настраиваем алерты по расходу, CPL, лидам, аномалиям воронки и weekly-резюме для команды или фаундеров.',
  },
  {
    question: 'Работаете ли вы как внешний growth-отдел?',
    answer: 'Да. Для части клиентов Velox закрывает стратегию, перформанс, аналитику, отчётность и приоритизацию гипотез.',
  },
  {
    question: 'Что нужно для старта?',
    answer: 'Доступы к рекламным кабинетам и аналитике, вводный созвон, информация о воронке, экономике и текущих ограничениях продукта.',
  },
] as const;

export const industries = [
  {
    title: 'B2B SaaS',
    description: 'Длинные циклы сделки, high-intent трафик, контент и SEO под demo/pipeline.',
    icon: Globe,
  },
  {
    title: 'EdTech',
    description: 'Сегментация спроса, economics-first acquisition и удержание в обучающей воронке.',
    icon: BookOpenText,
  },
  {
    title: 'Fintech & IT Services',
    description: 'Строгая аналитика, высокие требования к качеству лидов и прозрачные согласования.',
    icon: BarChart3,
  },
  {
    title: 'Mobile & Product-led',
    description: 'Связка paid acquisition, product analytics и retention, а не только закупка installs.',
    icon: Bot,
  },
] as const;

export const blogPosts = [
  {
    title: 'Как считать CAC для B2B SaaS без самообмана',
    type: 'Guide',
    excerpt: 'Разбираем, какие расходы включать в CAC, как смотреть payback и почему CPL часто уводит не туда.',
  },
  {
    title: 'SEO для tech-компаний: как строить pipeline, а не просто трафик',
    type: 'Research',
    excerpt: 'Показываем структуру контент-хаба, который работает на спрос, демо и удержание интереса в длинной сделке.',
  },
  {
    title: 'Telegram alerts для growth-команды: какие сигналы реально полезны',
    type: 'Template',
    excerpt: 'Список алертов и weekly-дайджестов, которые помогают замечать проблемы до конца месяца.',
  },
] as const;

export const contactLinks = [
  { label: 'hello@velox-growth.ru', href: 'mailto:hello@velox-growth.ru' },
  { label: 'Telegram @velox_growth', href: 'https://t.me/velox_growth' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/velox-growth' },
] as const;

export const budgetOptions = [
  '',
  'До 150 000 ₽',
  '150 000–300 000 ₽',
  '300 000–700 000 ₽',
  '700 000 ₽+',
] as const;