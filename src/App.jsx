
import { useEffect, useState } from 'react'
import './App.css'

const currentYear = new Date().getFullYear()

const content = {
  en: {
    nav: ['About', 'Skills', 'Education', 'Projects'],
    hello: 'Hello, I’m',
    name: 'Mohamed Salah.',
    role: 'Computer Science Student & Aspiring Developer',
    intro: 'I enjoy turning curious ideas into thoughtful digital experiences — one line of code at a time.',
    connect: 'Let’s connect',
    available: 'Open to learning opportunities',
    scroll: 'Scroll to explore',
    lang: 'العربية',
    aboutKicker: 'A LITTLE ABOUT ME',
    aboutTitle: 'Building my path in tech.',
    about: 'I’m a second-year Computer Science student at the Faculty of Computers and Information, Zagazig University. I’m passionate about learning, problem-solving, and creating clean digital products that make a difference.',
    facts: [['02', 'Year of study'], ['CS', 'Department'], ['AR / EN', 'Languages']],
    skillsKicker: 'WHAT I’M LEARNING',
    skillsTitle: 'Skills & tools.',
    skillsText: 'I’m steadily developing a practical toolkit through coursework and hands-on exploration.',
    educationKicker: 'MY EDUCATION',
    educationTitle: 'Always learning.',
    degree: 'Bachelor of Computer Science',
    school: 'Faculty of Computers and Information · Zagazig University',
    year: '2025 — Present · Second year',
    projectsKicker: 'MY WORK',
    projectsTitle: 'Projects are on the way.',
    projectsText: 'I’m currently learning, experimenting, and preparing my first portfolio projects. Check back soon.',
    footer: 'Designed & built with curiosity.'
  },

  ar: {
    nav: ['نبذة', 'المهارات', 'التعليم', 'المشاريع'],
    hello: 'أهلاً، أنا',
    name: 'محمد صلاح.',
    role: 'طالب علوم حاسب ومطوّر طموح',
    intro: 'أستمتع بتحويل الأفكار الفضولية إلى تجارب رقمية مدروسة — سطراً برمجياً تلو الآخر.',
    connect: 'تواصل معي',
    available: 'متاح لفرص التعلّم',
    scroll: 'اكتشف المزيد',
    lang: 'EN',
    aboutKicker: 'نبذة عني',
    aboutTitle: 'أبني طريقي في عالم التقنية.',
    about: 'أنا طالب في السنة الثانية بقسم علوم الحاسب في كلية الحاسبات والمعلومات، جامعة الزقازيق. شغوف بالتعلّم وحل المشكلات وصناعة منتجات رقمية أنيقة تصنع فرقاً.',
    facts: [['02', 'السنة الدراسية'], ['CS', 'القسم'], ['AR / EN', 'اللغات']],
    skillsKicker: 'ما أتعلمه',
    skillsTitle: 'المهارات والأدوات.',
    skillsText: 'أطوّر أدواتي العملية باستمرار عبر الدراسة والتجربة والمشروعات التطبيقية.',
    educationKicker: 'تعليمي',
    educationTitle: 'أتعلّم دائماً.',
    degree: 'بكالوريوس علوم الحاسب',
    school: 'كلية الحاسبات والمعلومات · جامعة الزقازيق',
    year: '٢٠٢٥ — الآن · السنة الثانية',
    projectsKicker: 'أعمالي',
    projectsTitle: 'المشاريع قريباً.',
    projectsText: 'أتعلم وأجرّب حالياً وأستعد لعرض أول مشروعاتي هنا. عد قريباً.',
    footer: 'صُمم وبُني بشغف.'
  }
}

function Icon({ name, size = 20 }) {
  const icons = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    github: (
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.54 1.04 1.54 1.04.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.8c.85 0 1.7.12 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.9.68 1.81v2.68c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    ),
    code: (
      <>
        <path d="m8 9-3 3 3 3" />
        <path d="m16 9 3 3-3 3" />
        <path d="m14 5-4 14" />
      </>
    ),
    spark: (
      <path d="m12 3-1.5 5.5L5 10l5.5 1.5L12 17l1.5-5.5L19 10l-5.5-1.5L12 3Z" />
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

function App() {
  const [language, setLanguage] = useState('en')
  const [menuOpen, setMenuOpen] = useState(false)

  const t = content[language]
  const arabic = language === 'ar'

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = arabic ? 'rtl' : 'ltr'
  }, [language, arabic])

  const titles = arabic
    ? ['البرمجة', 'تطوير الويب', 'نقاط القوة']
    : ['Programming', 'Web development', 'Core strengths']

  const skillTags = [
    ['C++', 'Python', 'JavaScript'],
    ['HTML', 'CSS', 'React'],
    ['Problem Solving', 'Algorithms', 'Learning']
  ]

  return (
    <main className="site-shell">

      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="grid-glow" />

      {/* Navigation */}
      <nav className="nav wrap" aria-label="Main navigation">

        <a className="brand" href="#home" aria-label="Mohamed Salah home">
          <span>M</span>S
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <i />
          <i />
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['about', 'skills', 'education', 'projects'].map((item, i) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setMenuOpen(false)}
            >
              {t.nav[i]}
            </a>
          ))}
        </div>

        <button
          className="lang-toggle"
          onClick={() => setLanguage(arabic ? 'en' : 'ar')}
          aria-label="Change language"
        >
          {t.lang}
        </button>

      </nav>

      {/* Hero */}
      <section className="hero wrap" id="home">

        <div className="hero-copy reveal">

          <div className="eyebrow">
            <span className="pulse" />
            {t.available}
          </div>

          <p className="greeting">{t.hello}</p>

          <h1>{t.name}</h1>

          <p className="role">{t.role}</p>

          <p className="intro">{t.intro}</p>

          <div className="hero-actions">

            <a
              className="button primary"
              href="mailto:01092193799.mohamed@gmail.com"
            >
              {t.connect}
              <Icon name="arrow" />
            </a>

            <a
              className="button ghost"
              href="https://github.com/mohmedsalah1378-arch"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="github" />
              GitHub
            </a>

          </div>

        </div>

        {/* Hero Art - Profile Image */}
        <div className="hero-art reveal delay-one" aria-hidden="true">

          <div className="portrait-card">

            <div className="avatar" style={{ overflow: 'hidden' }}>
              <img
                src="/profile.webp"
                alt="Mohamed Salah"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 45%',
                  transform: 'scale(1.45)',
                  borderRadius: 'inherit',
                  display: 'block'
                }}
              />
            </div>

            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="floating-card code-card">
              <span>const</span> future = <b>'bright'</b>;
            </div>

            <div className="floating-card location-card">
              Zagazig, EG <span>✦</span>
            </div>

          </div>

        </div>

        <a href="#about" className="scroll-cue">
          <span />
          <small>{t.scroll}</small>
        </a>

      </section>

      {/* About */}
      <section className="section wrap" id="about">

        <div className="section-heading reveal">
          <p className="kicker">01 / {t.aboutKicker}</p>
          <h2>{t.aboutTitle}</h2>
        </div>

        <div className="about-grid">

          <p className="about-text reveal delay-one">
            {t.about}
          </p>

          <div className="facts reveal delay-two">
            {t.facts.map(([number, label]) => (
              <div className="fact" key={label}>
                <strong>{number}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* Skills */}
      <section className="section wrap" id="skills">

        <div className="section-heading reveal">

          <p className="kicker">02 / {t.skillsKicker}</p>

          <h2>{t.skillsTitle}</h2>

          <p className="section-subtitle">
            {t.skillsText}
          </p>

        </div>

        <div className="skills-grid reveal delay-one">

          {titles.map((title, index) => (
            <article className="skill-card" key={title}>

              <div className="skill-number">
                0{index + 1}
              </div>

              <Icon
                name={
                  index === 0
                    ? 'code'
                    : index === 1
                      ? 'spark'
                      : 'arrow'
                }
              />

              <h3>{title}</h3>

              <div className="tags">
                {skillTags[index].map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

            </article>
          ))}

        </div>

      </section>

      {/* Education */}
      <section className="section wrap" id="education">

        <div className="section-heading reveal">
          <p className="kicker">03 / {t.educationKicker}</p>
          <h2>{t.educationTitle}</h2>
        </div>

        <article className="education-card reveal delay-one">

          <div className="uni-mark">ZU</div>

          <div>
            <p className="date">{t.year}</p>
            <h3>{t.degree}</h3>
            <p>{t.school}</p>
          </div>

          <span className="education-dot" />

        </article>

      </section>

      {/* Projects */}
      <section className="section wrap projects" id="projects">

        <div className="section-heading reveal">
          <p className="kicker">04 / {t.projectsKicker}</p>
          <h2>{t.projectsTitle}</h2>
        </div>

        <div className="soon-card reveal delay-one">

          <div className="soon-icon">
            <Icon name="spark" size={27} />
          </div>

          <p>{t.projectsText}</p>

          <div className="soon-line">
            <span />
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="footer wrap">

        <p>
          © {currentYear} Mohamed Salah. {t.footer}
        </p>

        <div>

          <a
            href="mailto:01092193799.mohamed@gmail.com"
            aria-label="Email"
          >
            <Icon name="mail" size={18} />
          </a>

          <a
            href="https://github.com/mohmedsalah1378-arch"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" size={18} />
          </a>

        </div>

      </footer>

    </main>
  )
}

export default App
