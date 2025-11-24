import { useEffect, useState } from 'react'
import profileImg from './assets/ayoub.jpg'

const sections = ['contact']

const translations = {
  en: {
    nav: {
      work: 'Work',
      contact: 'Contact',
    },
    hero: {
      badge: 'Tripoli-based engineer • Web · App · WinForms',
      title: 'Company or founder? Let’s launch your next experience.',
      description:
        'Whether you’re a business creating a flagship site or a person building an online store, I craft React, mobile, and WinForms products that feel fast, polished, and dependable.',
      primaryCta: 'Start a project',
    },
    stats: [],
    about: {
      label: 'Capabilities',
      title: 'Full-stack execution with measurable outcomes',
      bullets: [
        'Frontend systems with React, Vite, and Tailwind',
        'Cross-platform apps via React Native & Flutter',
        'Modern systems with refreshed interfaces and features',
        'Instrumentation, QA, and clear documentation',
      ],
      availabilityLabel: '',
      availabilityValue: '',
    },
    headerMeta: {
      education: 'Independent full-stack engineer',
      focus: 'Tripoli, Libya • Web · App · WinForms',
    },
    workSection: {
      eyebrow: '',
      title: '',
      description:
        'Each engagement starts with a technical discovery session—bring your ideas or inspiration and let’s map the build together.',
    },
    projects: [],
    contact: {
      introLabel: 'ready when you are',
      headline: 'Tell me about the web, app, or desktop experience you need.',
      body: 'I reply within 24 hours with timelines, stack recommendations, and a transparent investment range.',
      emailLabel: 'ayoubeldeeb.dev@gmail.com',
      whatsappLabel: '+218 94-219-2593 (WhatsApp)',
      phoneLabel: '+218 91-737-3396 (Direct)',
      facebookLabel: 'Connect on Facebook',
    },
    footer: 'Ayoub Eldeeb. Built in Tripoli.',
    ui: {
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
      languageToggle: 'العربية',
    },
  },
  ar: {
    nav: {
      work: 'الأعمال',
      contact: 'التواصل',
    },
    hero: {
      badge: 'مطور مستقل من طرابلس • ويب · تطبيقات · WinForms',
      title: 'شركة أو صاحب فكرة؟ لنطلق حضورك الرقمي.',
      description:
        'سواء كنت شركة تبحث عن موقع رئيسي أو فرداً يريد متجره الإلكتروني، أبني مواقع React وتطبيقات متعددة المنصات وأنظمة WinForms بأداء عالٍ وتجربة مصقولة.',
      primaryCta: 'ابدأ مشروعك',
    },
    stats: [],
    about: {
      label: 'مجالات العمل',
      title: 'تنفيذ متكامل بنتائج قابلة للقياس',
      bullets: [
        'واجهات React و Vite و Tailwind',
        'تطبيقات React Native و Flutter',
        'منظومات بواجهات ومزايا حديثة',
        'قياس الأداء والاختبارات والتوثيق',
      ],
      availabilityLabel: '',
      availabilityValue: '',
    },
    headerMeta: {
      education: 'مطور مستقل متفرغ',
      focus: 'طرابلس، ليبيا • ويب · تطبيقات · WinForms',
    },
    workSection: {
      eyebrow: '',
      title: '',
      description: 'كل تعاون يبدأ بجلسة استكشاف تقنية، اطلق العنان لأفكارك أو أي شيء محفز.',
    },
    projects: [],
    contact: {
      introLabel: 'جاهز للاستماع',
      headline: 'أخبرني عن تجربة الويب أو التطبيق أو سطح المكتب التي تحتاجها.',
      body: 'أرد خلال 24 ساعة مع الخطة الزمنية والتقنيات والتكلفة التقديرية.',
      emailLabel: 'ayoubeldeeb.dev@gmail.com',
      whatsappLabel: '+218 94-219-2593 (واتساب)',
      phoneLabel: '+218 91-737-3396 (مباشر)',
      facebookLabel: 'تواصل عبر فيسبوك',
    },
    footer: 'أيوب الذيب. صُمم في طرابلس.',
    ui: {
      darkMode: 'الوضع الداكن',
      lightMode: 'الوضع الفاتح',
      languageToggle: 'English',
    },
  },
}

const SectionHeading = ({ eyebrow, title, description, language = 'en' }) => (
  <div className="max-w-3xl space-y-4">
    <p
      className={`text-xs font-semibold ${
        language === 'ar' ? 'tracking-[0.2em]' : 'uppercase tracking-[0.4em]'
      } text-accent dark:text-accent-soft`}
    >
      {eyebrow}
    </p>
    <h2 className="font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-white md:text-5xl">
      {title}
    </h2>
    <p className="text-lg text-slate-600 dark:text-slate-300">{description}</p>
  </div>
)

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en')
  const [activeSection, setActiveSection] = useState(sections[0])
  const t = translations[language]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language === 'ar' ? 'ar' : 'en'
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('language', language)
  }, [language])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((sectionId) => {
      const el = document.getElementById(sectionId)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const variant = (lightClasses, darkClasses) => (theme === 'light' ? lightClasses : darkClasses)

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'))
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 ${variant('bg-slate-50 text-slate-900', 'bg-ink text-slate-50')}`}>
      <div
        className={`relative isolate overflow-hidden [background-size:80px_80px] ${variant(
          'bg-gradient-to-b from-white via-slate-50 to-slate-100',
          'bg-grid-noise',
        )}`}
      >
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${variant(
            'from-white/80 via-slate-50 to-slate-100',
            'from-white/5 via-ink to-ink',
          )}`}
        />
        <div
          className={`pointer-events-none absolute inset-y-0 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full blur-[120px] ${variant(
            'bg-accent/30',
            'bg-accent/20',
          )}`}
        />

        <div className="relative mx-auto flex max-w-6xl flex-col gap-20 px-6 pb-20 pt-10 md:px-8 lg:px-12">
          <header
            className={`flex flex-col gap-6 rounded-3xl border p-6 backdrop-blur ${variant(
              'border-slate-200 bg-white/80 shadow-xl',
              'border-white/5 bg-white/5',
            )}`}
          >
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-12 w-12 overflow-hidden rounded-2xl border border-white/20">
                  <img
                    src={profileImg}
                    alt="Ayoub Eldeeb portrait"
                    className="h-full w-full object-cover"
                  />
                </span>
      <div>
                  <p className={`font-display text-lg ${variant('text-slate-900', 'text-white')}`}>Ayoub Eldeeb</p>
                  <p className={`text-xs ${variant('text-slate-600', 'text-slate-400')}`}>Software developer</p>
                </div>
              </div>
              <nav className="relative hidden items-center gap-6 text-sm font-medium md:flex">
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className={`group relative px-1 pb-2 transition duration-300 ${
                    activeSection === 'contact'
                      ? variant('text-slate-900', 'text-white')
                      : variant('text-slate-500 hover:text-slate-900', 'text-slate-400 hover:text-white')
                  }`}
                >
                  <span>{t.nav.contact}</span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent transition-all duration-300 ${
                      activeSection === 'contact' ? 'opacity-100' : 'translate-y-1 opacity-0 group-hover:opacity-60'
                    }`}
                  />
                </button>
              </nav>
              <div className="hidden items-center gap-3 md:flex">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${variant(
                    'border-slate-200 bg-white text-slate-900 hover:border-slate-300',
                    'border-white/10 bg-white/5 text-white hover:border-white/40',
                  )}`}
                >
                  {t.ui.languageToggle}
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${variant(
                    'border-slate-200 bg-white text-slate-900 hover:border-slate-300',
                    'border-white/10 bg-white/5 text-white hover:border-white/40',
                  )}`}
                >
                  {theme === 'light' ? t.ui.darkMode : t.ui.lightMode}
                </button>
              </div>
            </div>
            <div className={`flex flex-wrap items-center gap-4 text-xs ${variant('text-slate-500', 'text-slate-400')}`}>
              <span
                className={`rounded-full border px-3 py-1 ${language === 'ar' ? 'tracking-[0.2em]' : 'uppercase tracking-[0.4em]'} ${variant(
                  'border-slate-300 text-slate-600',
                  'border-white/10 text-accent-soft',
                )}`}
              >
                {t.headerMeta.education}
              </span>
              <span>{t.headerMeta.focus}</span>
            </div>
          </header>

          <section className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-10">
              <p
                className={`inline-flex rounded-full border px-4 py-1 text-sm ${variant(
                  'border-slate-200 text-slate-600',
                  'border-white/10 text-slate-300',
                )}`}
              >
                {t.hero.badge}
              </p>
              <div className="space-y-6">
                <h1 className={`font-display text-5xl leading-tight md:text-6xl ${variant('text-slate-900', 'text-white')}`}>
                  {t.hero.title}
                </h1>
                <p className={`text-xl md:text-2xl ${variant('text-slate-600', 'text-slate-300')}`}>
                  {t.hero.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-white px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-glow">
                  {t.hero.primaryCta}
                </button>
              </div>
              {t.stats.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-3">
                  {t.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className={`rounded-2xl border p-5 text-center shadow-glow ${variant(
                        'border-slate-200 bg-white',
                        'border-white/10 bg-white/5',
                      )}`}
                    >
                      <p className={`font-display text-3xl ${variant('text-slate-900', 'text-white')}`}>{stat.value}</p>
                      <p className={`text-sm ${variant('text-slate-500', 'text-slate-400')}`}>{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div
              className={`rounded-[32px] border p-1 backdrop-blur ${variant(
                'border-slate-200 bg-white/70',
                'border-white/10 bg-gradient-to-b from-white/10 to-white/0',
              )}`}
            >
              <div
                className={`space-y-6 rounded-[28px] p-8 ${variant(
                  'bg-slate-50',
                  'bg-ink-light/80',
                )}`}
              >
                <div className="space-y-2">
                  <p className={`text-sm ${variant('text-slate-500', 'text-slate-400')}`}>{t.about.label}</p>
                  <h3 className={`font-display text-2xl ${variant('text-slate-900', 'text-white')}`}>{t.about.title}</h3>
                </div>
                <ul className={`space-y-4 ${variant('text-slate-600', 'text-slate-300')}`}>
                  {t.about.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                      {item}
                    </li>
                  ))}
                </ul>
                {t.about.availabilityLabel && (
                  <div
                    className={`rounded-2xl border p-4 ${variant(
                      'border-slate-200 bg-white',
                      'border-white/10 bg-white/5',
                    )}`}
                  >
                    <p className={`text-sm ${variant('text-slate-500', 'text-slate-300')}`}>
                      {t.about.availabilityLabel}
                    </p>
                    <p className={`font-display text-3xl ${variant('text-slate-900', 'text-white')}`}>
                      {t.about.availabilityValue}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>


          <section
            id="contact"
            className="rounded-[32px] border border-white/10 bg-gradient-to-r from-accent to-accent-soft p-10 text-ink shadow-glow"
          >
            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-4 max-w-2xl">
                <p
                  className={`text-xs font-semibold ${language === 'ar' ? 'tracking-[0.2em]' : 'uppercase tracking-[0.5em]'} text-white/70`}
                >
                  {t.contact.introLabel}
                </p>
                <h3 className="font-display text-3xl text-white">{t.contact.headline}</h3>
                <p className="text-white/80">{t.contact.body}</p>
              </div>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:ayoubeldeeb.dev@gmail.com"
                  className="rounded-full bg-white px-6 py-3 text-center font-semibold text-ink"
                >
                  {t.contact.emailLabel}
                </a>
                <a
                  href="tel:+218942192593"
                  className="rounded-full border border-white/60 px-6 py-3 text-center font-semibold text-white/90 hover:text-white"
                >
                  {t.contact.whatsappLabel}
                </a>
                <a
                  href="tel:+218917373396"
                  className="rounded-full border border-white/60 px-6 py-3 text-center font-semibold text-white/90 hover:text-white"
                >
                  {t.contact.phoneLabel}
                </a>
                <a
                  href="https://www.facebook.com/ayoub.eldeeb.5/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/60 px-6 py-3 text-center font-semibold text-white/90 hover:text-white"
                >
                  {t.contact.facebookLabel}
        </a>
      </div>
            </div>
          </section>

          <footer
            className={`flex flex-col gap-6 border-t py-8 text-xs md:flex-row md:items-center md:justify-between ${variant(
              'border-slate-200 text-slate-500',
              'border-white/5 text-slate-500',
            )}`}
          >
            <p>
              © {new Date().getFullYear()} {t.footer}
            </p>
            <div className="flex gap-6">
              {['Behance', 'LinkedIn', 'Dribbble'].map((link) => (
                <a key={link} href="#" className="text-slate-400 transition hover:text-white">
                  {link}
                </a>
              ))}
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}

export default App
