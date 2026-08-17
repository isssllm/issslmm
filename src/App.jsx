import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Download,
  Github,
  Globe2,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Rocket,
  Send,
  Sparkles,
  TerminalSquare,
  Trophy,
  Users,
  X,
  Zap,
  Linkedin
} from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

const nav = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['contact', 'Contact']
];

const translations = {
  en: {
    available: 'AVAILABLE FOR WORK',
    based: 'BASED IN ASTANA, KAZAKHSTAN',
    heroTop: "Hi, I'm",
    role: 'FRONTEND DEVELOPER',
    heroText:
      'I build modern, fast and responsive digital experiences with React / Next.js and a product mindset.',
    projects: 'VIEW PROJECTS',
    cv: 'DOWNLOAD CV',

    aboutEyebrow: 'ABOUT ME',
    aboutTitle: 'A DEVELOPER WHO BUILDS WITH PURPOSE',
    aboutText:
      'I’m Islam Narymbay, a frontend-focused developer who loves turning ideas into polished digital products. I focus on clean interfaces, smooth interactions and real business value.',
    more: 'MORE ABOUT ME',

    featured: 'FEATURED PROJECTS',
    allProjects: 'VIEW ALL PROJECTS',

    build: "LET’S BUILD SOMETHING GREAT TOGETHER",
    contactMe: 'CONTACT ME',

    caseBack: 'BACK TO PROJECTS',
    caseStudy: 'CASE STUDY',
    overview: 'OVERVIEW',
    brief: 'THE BRIEF',
    solution: 'SOLUTION',
    whatBuilt: 'WHAT I BUILT',
    stack: 'STACK',
    technologies: 'TECHNOLOGIES',
    result: 'RESULT',
    outcome: 'OUTCOME',
    liveProject: 'LIVE PROJECT',
    liveDescription:
      'Explore the finished website and see the project in action.',
    openWebsite: 'OPEN LIVE WEBSITE',

    projectsData: {
      '01': {
        category: 'AUTOMOTIVE / BUSINESS',
        note:
          'Digital platform for an automotive business focused on car sales, import and delivery across CIS countries.',
        brief:
          'Create a modern digital presence for an automotive business that makes the process of finding and purchasing a vehicle feel simple, trustworthy and premium.',
        solution:
          'Built a responsive business website with strong visual presentation, clear information hierarchy, interactive sections and conversion-focused calls to action.',
        technologies:
          'React · UI / UX · Responsive Design · Business Website',
        result:
          'A modern automotive platform designed to build trust, present the business professionally and turn visitors into potential customers.'
      },

      '02': {
        category: 'PERSONAL BRAND / EXECUTIVE',
        note:
          'Premium executive portfolio focused on leadership, operations, technology and digital transformation.',
        brief:
          'Create a high-end personal portfolio that presents executive experience, major projects, leadership expertise and professional achievements.',
        solution:
          'Designed a structured executive experience with strong typography, clear storytelling, project presentation and a premium visual hierarchy.',
        technologies:
          'React · UI / UX · Executive Portfolio · Responsive Design',
        result:
          'A professional digital portfolio that communicates leadership experience, expertise and large-scale transformation projects.'
      },

      '03': {
        category: 'EDTECH / EDUCATION',
        note:
          'Modern educational platform for children and teenagers learning programming through practical courses.',
        brief:
          'Create a modern landing page that explains educational programs clearly and encourages parents and students to book a trial lesson.',
        solution:
          'Built a conversion-focused interface with course sections, benefits, student results, testimonials, FAQ and strong calls to action.',
        technologies:
          'React · Vite · Tailwind · Responsive Design · Landing Page',
        result:
          'A modern EdTech website designed to present programming courses clearly and guide visitors toward registration.'
      }
    }
  },

  ru: {
    available: 'ОТКРЫТ К РАБОТЕ',
    based: 'АСТАНА, КАЗАХСТАН',
    heroTop: 'Привет, я',
    role: 'FRONTEND РАЗРАБОТЧИК',
    heroText:
      'Создаю современные, быстрые и адаптивные digital-продукты на React / Next.js с фокусом на UX и бизнес-задачу.',
    projects: 'СМОТРЕТЬ ПРОЕКТЫ',
    cv: 'СКАЧАТЬ CV',

    aboutEyebrow: 'ОБО МНЕ',
    aboutTitle: 'РАЗРАБОТЧИК, КОТОРЫЙ СОЗДАЁТ С ЦЕЛЬЮ',
    aboutText:
      'Я Ислам Нарымбай, frontend-разработчик. Люблю превращать идеи в аккуратные digital-продукты, уделяя внимание интерфейсам, скорости и деталям.',
    more: 'БОЛЬШЕ ОБО МНЕ',

    featured: 'ИЗБРАННЫЕ ПРОЕКТЫ',
    allProjects: 'ВСЕ ПРОЕКТЫ',

    build: 'ДАВАЙТЕ СОЗДАДИМ ЧТО-ТО КЛАССНОЕ',
    contactMe: 'СВЯЗАТЬСЯ',

    caseBack: 'НАЗАД К ПРОЕКТАМ',
    caseStudy: 'КЕЙС',
    overview: 'ОБЗОР',
    brief: 'ЗАДАЧА',
    solution: 'РЕШЕНИЕ',
    whatBuilt: 'ЧТО Я СДЕЛАЛ',
    stack: 'СТЕК',
    technologies: 'ТЕХНОЛОГИИ',
    result: 'РЕЗУЛЬТАТ',
    outcome: 'ИТОГ',
    liveProject: 'ЖИВОЙ ПРОЕКТ',
    liveDescription: 'Откройте готовый сайт и посмотрите проект в работе.',
    openWebsite: 'ОТКРЫТЬ САЙТ',

    projectsData: {
      '01': {
        category: 'АВТОМОБИЛИ / БИЗНЕС',
        note:
          'Digital-платформа для автомобильного бизнеса, занимающегося продажей, импортом и доставкой автомобилей по странам СНГ.',
        brief:
          'Создать современное цифровое представление автомобильного бизнеса, чтобы поиск и покупка автомобиля выглядели просто, надёжно и премиально.',
        solution:
          'Разработан адаптивный бизнес-сайт с сильной визуальной подачей, понятной структурой, интерактивными секциями и акцентом на обращение потенциальных клиентов.',
        technologies:
          'React · UI / UX · Адаптивная вёрстка · Business Website',
        result:
          'Современная автомобильная платформа, которая помогает вызывать доверие, профессионально представить бизнес и привлекать потенциальных клиентов.'
      },

      '02': {
        category: 'ЛИЧНЫЙ БРЕНД / EXECUTIVE',
        note:
          'Премиальное executive-портфолио с акцентом на лидерство, управление, технологии и цифровую трансформацию.',
        brief:
          'Создать премиальное персональное портфолио для презентации управленческого опыта, крупных проектов, экспертизы и профессиональных достижений.',
        solution:
          'Создана структурированная digital-презентация с выразительной типографикой, понятным повествованием, презентацией проектов и премиальной визуальной иерархией.',
        technologies:
          'React · UI / UX · Executive Portfolio · Адаптивная вёрстка',
        result:
          'Профессиональное цифровое портфолио, которое показывает опыт руководителя, экспертизу и крупные проекты цифровой трансформации.'
      },

      '03': {
        category: 'EDTECH / ОБРАЗОВАНИЕ',
        note:
          'Современная образовательная платформа для детей и подростков, изучающих программирование на практике.',
        brief:
          'Создать современный лендинг, который понятно рассказывает о программах обучения и мотивирует родителей и учеников записаться на пробный урок.',
        solution:
          'Создан конверсионный интерфейс с программами обучения, преимуществами, результатами учеников, отзывами, FAQ и сильными призывами к действию.',
        technologies:
          'React · Vite · Tailwind · Адаптивная вёрстка · Landing Page',
        result:
          'Современный EdTech-сайт, который понятно презентует курсы программирования и направляет посетителя к записи на обучение.'
      }
    }
  },

  kz: {
    available: 'ЖҰМЫСҚА АШЫҚ',
    based: 'АСТАНА, ҚАЗАҚСТАН',
    heroTop: 'Сәлем, мен',
    role: 'FRONTEND ӘЗІРЛЕУШІ',
    heroText:
      'React / Next.js арқылы заманауи, жылдам және адаптивті digital өнімдер жасаймын.',
    projects: 'ЖОБАЛАРДЫ КӨРУ',
    cv: 'CV ЖҮКТЕУ',

    aboutEyebrow: 'МЕН ТУРАЛЫ',
    aboutTitle: 'МАҚСАТПЕН ЖАСАЙТЫН ӘЗІРЛЕУШІ',
    aboutText:
      'Мен Ислам Нарымбай, frontend бағытындағы әзірлеушімін. Идеяларды таза интерфейстері бар нақты digital өнімдерге айналдырғанды ұнатамын.',
    more: 'ТОЛЫҒЫРАҚ',

    featured: 'ТАҢДАУЛЫ ЖОБАЛАР',
    allProjects: 'БАРЛЫҚ ЖОБАЛАР',

    build: 'БІРГЕ КЕРЕМЕТ НӘРСЕ ЖАСАЙЫҚ',
    contactMe: 'БАЙЛАНЫСУ',

    caseBack: 'ЖОБАЛАРҒА ОРАЛУ',
    caseStudy: 'ЖОБА КЕЙСІ',
    overview: 'ШОЛУ',
    brief: 'ТАПСЫРМА',
    solution: 'ШЕШІМ',
    whatBuilt: 'НЕ ЖАСАДЫМ',
    stack: 'СТЕК',
    technologies: 'ТЕХНОЛОГИЯЛАР',
    result: 'НӘТИЖЕ',
    outcome: 'ҚОРЫТЫНДЫ',
    liveProject: 'ЖҰМЫС ЖОБАСЫ',
    liveDescription: 'Дайын сайтты ашып, жобаның жұмысын көріңіз.',
    openWebsite: 'САЙТТЫ АШУ',

    projectsData: {
      '01': {
        category: 'АВТОМОБИЛЬ / БИЗНЕС',
        note:
          'ТМД елдеріне автомобиль сату, импорттау және жеткізу қызметтеріне арналған digital-платформа.',
        brief:
          'Автомобиль бизнесін заманауи түрде таныстырып, көлік іздеу мен сатып алу процесін қарапайым, сенімді және премиалды ету.',
        solution:
          'Күшті визуалды презентациясы, түсінікті құрылымы, интерактивті бөлімдері және клиентке бағытталған шақырулары бар адаптивті сайт жасалды.',
        technologies:
          'React · UI / UX · Адаптивті дизайн · Business Website',
        result:
          'Бизнесті кәсіби көрсетуге, сенім қалыптастыруға және әлеуетті клиенттерді тартуға бағытталған заманауи автомобиль платформасы.'
      },

      '02': {
        category: 'ЖЕКЕ БРЕНД / EXECUTIVE',
        note:
          'Басқару, көшбасшылық, технология және цифрлық трансформацияға бағытталған премиалды executive-портфолио.',
        brief:
          'Басқарушылық тәжірибені, ірі жобаларды, кәсіби сараптаманы және жетістіктерді көрсетуге арналған премиалды жеке портфолио жасау.',
        solution:
          'Айқын типографикасы, логикалық құрылымы, жобаларды презентациялау жүйесі және премиалды визуалды иерархиясы бар digital-портфолио жасалды.',
        technologies:
          'React · UI / UX · Executive Portfolio · Адаптивті дизайн',
        result:
          'Басқарушының тәжірибесін, сараптамасын және цифрлық трансформация жобаларын кәсіби түрде көрсететін заманауи портфолио.'
      },

      '03': {
        category: 'EDTECH / БІЛІМ БЕРУ',
        note:
          'Балалар мен жасөспірімдерге бағдарламалауды практикалық түрде үйретуге арналған заманауи білім беру платформасы.',
        brief:
          'Оқу бағдарламаларын түсінікті көрсетіп, ата-аналар мен оқушыларды сынақ сабағына жазылуға ынталандыратын заманауи лендинг жасау.',
        solution:
          'Курстар, артықшылықтар, оқушылардың нәтижелері, пікірлер, FAQ және әрекетке шақыру бөлімдері бар конверсияға бағытталған интерфейс жасалды.',
        technologies:
          'React · Vite · Tailwind · Адаптивті дизайн · Landing Page',
        result:
          'Бағдарламалау курстарын түсінікті таныстырып, келушілерді оқуға жазылуға бағыттайтын заманауи EdTech сайты.'
      }
    }
  }
};

// All interface copy that is not project-specific belongs here.
// This keeps every visible label reactive to the selected language.
const uiCopy = {
  en: {
    nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    basedTitle: 'BASED IN', basedLocation: 'ASTANA, KAZAKHSTAN', availabilityTitle: 'AVAILABLE', availabilityDetail: 'FOR FREELANCE & FULLTIME', experienceCard: 'EXPERIENCE', experienceDetail: '1+ YEARS DEVELOPMENT', scroll: 'SCROLL',
    stats: [['10+', 'PROJECTS COMPLETED'], ['5+', 'HAPPY CLIENTS'], ['1+', 'YEARS OF EXPERIENCE'], ['100%', 'DEDICATED TO QUALITY']],
    aboutCards: ['FRONTEND DEVELOPMENT', 'REACT / NEXT.JS', 'UI / UX DESIGN', 'CLIENT SATISFACTION'],
    skillsEyebrow: 'TECH STACK', skillsTitle: 'TOOLS I BUILD WITH', projectsTitle: 'SELECTED WORK',
    experienceEyebrow: 'EXPERIENCE', experienceTitle: <>BUILDING. LEARNING.<br /><span>SHIPPING.</span></>, experienceText: 'Focused on frontend engineering, client work and creating high-quality digital experiences.',
    timeline: [['2026 — NOW', 'Frontend Development', 'React, Next.js, modern UI, real client websites.'], ['2025 — 2026', 'First Product Builds', 'Learning fast, shipping projects and turning ideas into responsive interfaces.'], ['ONGOING', 'Cybersecurity + Engineering', 'Studying at Astana IT University and growing toward full-stack development.']],
    contactEyebrow: 'CONTACT', contactTitle: <>LET’S BUILD SOMETHING <span>GREAT</span> TOGETHER</>, contactText: 'Have a project, idea or opportunity? Let’s talk.',
    footerNav: 'NAVIGATION', footerContacts: 'CONTACTS', footerFollow: 'FOLLOW ME', role: 'FRONTEND DEVELOPER', terminalStatus: 'available_for_work = true', projectTags: [['WEB DEVELOPMENT', 'UI / UX', 'BUSINESS'], ['EXECUTIVE', 'PORTFOLIO', 'UI / UX'], ['EDTECH', 'LANDING PAGE', 'RESPONSIVE']], rights: '© 2026 All rights reserved.'
  },
  ru: {
    nav: { home: 'Главная', about: 'Обо мне', skills: 'Навыки', projects: 'Проекты', experience: 'Опыт', contact: 'Контакты' },
    basedTitle: 'Я НАХОЖУСЬ В', basedLocation: 'АСТАНЕ, КАЗАХСТАН', availabilityTitle: 'ОТКРЫТ К РАБОТЕ', availabilityDetail: 'ФРИЛАНС И ПОЛНАЯ ЗАНЯТОСТЬ', experienceCard: 'ОПЫТ', experienceDetail: '1+ ГОД В РАЗРАБОТКЕ', scroll: 'ЛИСТАЙТЕ',
    stats: [['10+', 'ЗАВЕРШЁННЫХ ПРОЕКТОВ'], ['5+', 'ДОВОЛЬНЫХ КЛИЕНТОВ'], ['1+', 'ГОД ОПЫТА'], ['100%', 'ВНИМАНИЯ К КАЧЕСТВУ']],
    aboutCards: ['FRONTEND-РАЗРАБОТКА', 'REACT / NEXT.JS', 'UI / UX ДИЗАЙН', 'УДОВЛЕТВОРЁННОСТЬ КЛИЕНТОВ'],
    skillsEyebrow: 'ТЕХНОЛОГИИ', skillsTitle: 'ИНСТРУМЕНТЫ, С КОТОРЫМИ Я РАБОТАЮ', projectsTitle: 'ВЫБРАННЫЕ РАБОТЫ',
    experienceEyebrow: 'ОПЫТ', experienceTitle: <>СОЗДАЮ. УЧУСЬ.<br /><span>РАЗВИВАЮСЬ.</span></>, experienceText: 'Занимаюсь frontend-разработкой, работаю с клиентами и создаю качественные цифровые продукты.',
    timeline: [['2026 — СЕЙЧАС', 'Frontend-разработка', 'React, Next.js, современный UI и реальные сайты для клиентов.'], ['2025 — 2026', 'Первые продуктовые проекты', 'Быстро учусь, запускаю проекты и превращаю идеи в адаптивные интерфейсы.'], ['ПОСТОЯННО', 'Кибербезопасность и инженерия', 'Учусь в Astana IT University и развиваюсь в сторону full-stack разработки.']],
    contactEyebrow: 'КОНТАКТЫ', contactTitle: <>ДАВАЙТЕ СОЗДАДИМ <span>КРУТОЙ</span> ПРОЕКТ ВМЕСТЕ</>, contactText: 'Есть проект, идея или предложение? Давайте обсудим.',
    footerNav: 'НАВИГАЦИЯ', footerContacts: 'КОНТАКТЫ', footerFollow: 'СОЦСЕТИ', role: 'FRONTEND-РАЗРАБОТЧИК', terminalStatus: 'готов_к_работе = да', projectTags: [['ВЕБ-РАЗРАБОТКА', 'UI / UX', 'БИЗНЕС'], ['РУКОВОДИТЕЛЬ', 'ПОРТФОЛИО', 'UI / UX'], ['EDTECH', 'ЛЕНДИНГ', 'АДАПТИВ']], rights: '© 2026 Все права защищены.'
  },
  kz: {
    nav: { home: 'Басты бет', about: 'Мен туралы', skills: 'Дағдылар', projects: 'Жобалар', experience: 'Тәжірибе', contact: 'Байланыс' },
    basedTitle: 'ОРНАЛАСҚАН ЖЕРІМ', basedLocation: 'АСТАНА, ҚАЗАҚСТАН', availabilityTitle: 'ЖҰМЫСҚА АШЫҚ', availabilityDetail: 'ФРИЛАНС ЖӘНЕ ТОЛЫҚ ЖҰМЫС', experienceCard: 'ТӘЖІРИБЕ', experienceDetail: '1+ ЖЫЛ ӘЗІРЛЕУ', scroll: 'ТӨМЕН ТҮСІҢІЗ',
    stats: [['10+', 'АЯҚТАЛҒАН ЖОБА'], ['5+', 'ҚАНАҒАТТАНҒАН КЛИЕНТ'], ['1+', 'ЖЫЛДЫҚ ТӘЖІРИБЕ'], ['100%', 'САПАҒА БЕРІЛГЕНДІК']],
    aboutCards: ['FRONTEND ӘЗІРЛЕУ', 'REACT / NEXT.JS', 'UI / UX ДИЗАЙН', 'КЛИЕНТ ҚАНАҒАТТАНУЫ'],
    skillsEyebrow: 'ТЕХНОЛОГИЯЛАР', skillsTitle: 'МЕН ҚОЛДАНАТЫН ҚҰРАЛДАР', projectsTitle: 'ТАҢДАУЛЫ ЖҰМЫСТАР',
    experienceEyebrow: 'ТӘЖІРИБЕ', experienceTitle: <>ЖАСАЙМЫН. ҮЙРЕНЕМІН.<br /><span>ЖЕТКІЗЕМІН.</span></>, experienceText: 'Frontend-инженерияға, клиенттік жобаларға және сапалы цифрлық өнімдерге назар аударамын.',
    timeline: [['2026 — ҚАЗІР', 'Frontend әзірлеу', 'React, Next.js, заманауи UI және нақты клиенттік веб-сайттар.'], ['2025 — 2026', 'Алғашқы өнімдік жобалар', 'Жылдам үйренемін, жобаларды шығарамын және идеяларды адаптивті интерфейстерге айналдырамын.'], ['ҮЗДІКСІЗ', 'Киберқауіпсіздік және инженерия', 'Astana IT University-де оқимын және full-stack әзірлеуге қарай дамып келемін.']],
    contactEyebrow: 'БАЙЛАНЫС', contactTitle: <>БІРГЕ <span>ТАМАША</span> ЖОБА ЖАСАЙЫҚ</>, contactText: 'Жобаңыз, идеяңыз немесе ұсынысыңыз бар ма? Сөйлесейік.',
    footerNav: 'НАВИГАЦИЯ', footerContacts: 'БАЙЛАНЫСТАР', footerFollow: 'ӘЛЕУМЕТТІК ЖЕЛІЛЕР', role: 'FRONTEND ӘЗІРЛЕУШІ', terminalStatus: 'жұмысқа_дайын = иә', projectTags: [['ВЕБ-ӘЗІРЛЕУ', 'UI / UX', 'БИЗНЕС'], ['БАСШЫ', 'ПОРТФОЛИО', 'UI / UX'], ['EDTECH', 'ЛЕНДИНГ', 'АДАПТИВТІ']], rights: '© 2026 Барлық құқық қорғалған.'
  }
};

const projects = [
  {
    id: '01',
    title: 'OSMAN AUTO',
    desc:
      'Digital platform for an automotive business focused on car sales, import and delivery across CIS countries.',
    image: '/projects/osman-auto.jpg',
    tags: ['WEB DEVELOPMENT', 'UI / UX', 'BUSINESS'],
    url: 'https://osman-auto.com/'
  },
  {
    id: '02',
    title: 'ASKHAT EXECUTIVE',
    desc:
      'Premium executive portfolio designed to present leadership experience, large-scale projects and digital transformation expertise.',
    image: '/projects/askhat-executive.jpg',
    tags: ['EXECUTIVE', 'PORTFOLIO', 'UI / UX'],
    url: 'https://askhat-executive-portfolio.vercel.app/'
  },
  {
    id: '03',
    title: 'CODECRAFT',
    desc:
      'Modern educational platform for children and teenagers learning programming through practical courses.',
    image: '/projects/codecraft.jpg',
    tags: ['EDTECH', 'LANDING PAGE', 'RESPONSIVE'],
    url: 'https://code-craft-lac.vercel.app/'
  }
];

function Globe() {
  const group = useRef();

  const dots = useMemo(() => {
    const arr = [];

    for (let i = 0; i < 280; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 280);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.cos(phi);
      const z = Math.sin(phi) * Math.sin(theta);

      arr.push([x * 2.1, y * 2.1, z * 2.1]);
    }

    return arr;
  }, []);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={group} rotation={[0.1, -0.5, 0]}>
      <mesh>
        <sphereGeometry args={[2.1, 48, 48]} />
        <meshBasicMaterial
          color="#041408"
          transparent
          opacity={0.5}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[2.12, 32, 24]} />
        <meshBasicMaterial
          color="#59ff30"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array(dots.flat())}
            count={dots.length}
            itemSize={3}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#5dff39"
          size={0.035}
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[2.4, 0.012, 10, 180]} />
        <meshBasicMaterial
          color="#5dff39"
          transparent
          opacity={0.35}
        />
      </mesh>

      <mesh rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[2.6, 0.008, 10, 180]} />
        <meshBasicMaterial
          color="#5dff39"
          transparent
          opacity={0.25}
        />
      </mesh>
    </group>
  );
}

function GlobeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true
      }}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        background: 'transparent'
      }}
    >
      <ambientLight intensity={1.2} color="#a8ff9a" />

      <pointLight
        position={[4, 2, 5]}
        intensity={12}
        color="#59ff30"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={4}
        color="#d5ffd1"
      />

      <Stars
        radius={20}
        depth={8}
        count={1200}
        factor={1.2}
        saturation={0}
        fade
        speed={0.4}
      />

      <Suspense fallback={null}>
        <Globe />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        rotateSpeed={0.4}
      />
    </Canvas>
  );
}

function CursorFX() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const sx = useSpring(x, {
    stiffness: 350,
    damping: 28
  });

  const sy = useSpring(y, {
    stiffness: 350,
    damping: 28
  });

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX - 7);
      y.set(e.clientY - 7);
    };

    window.addEventListener('pointermove', move);

    return () => {
      window.removeEventListener('pointermove', move);
    };
  }, [x, y]);

  return (
    <motion.div
      className="cursor-dot"
      style={{
        x: sx,
        y: sy
      }}
    />
  );
}

function ProjectCaseStudy({ project, onBack, lang }) {
  const t = translations[lang];
  const data =
    t.projectsData[project.id] || t.projectsData['01'];

  return (
    <motion.section
      className="section-pad case-study-page"
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      exit={{
        opacity: 0,
        y: -20
      }}
      transition={{
        duration: 0.5
      }}
    >
      <div className="shell">

        <button
          className="small-link case-back"
          onClick={onBack}
        >
          ← {t.caseBack}
        </button>

        <div
          className="section-eyebrow"
          style={{
            marginTop: 28
          }}
        >
          {project.id} — {t.caseStudy}
        </div>

        <div className="case-category">
          {data.category}
        </div>

        <h1 className="case-title">
          {project.title}
        </h1>

        <p className="case-study-note">
          {data.note}
        </p>

        <div
          className="case-hero"
          style={{
            backgroundImage: `
              linear-gradient(
                180deg,
                transparent 20%,
                rgba(4,5,4,.88) 100%
              ),
              url('${project.image}')
            `
          }}
        />

        <div className="case-grid">

          <div>
            <small>
              01 — {t.overview}
            </small>

            <h3>
              {t.brief}
            </h3>

            <p>
              {data.brief}
            </p>
          </div>

          <div>
            <small>
              02 — {t.solution}
            </small>

            <h3>
              {t.whatBuilt}
            </h3>

            <p>
              {data.solution}
            </p>
          </div>

          <div>
            <small>
              03 — {t.stack}
            </small>

            <h3>
              {t.technologies}
            </h3>

            <p>
              {data.technologies}
            </p>
          </div>

          <div>
            <small>
              04 — {t.result}
            </small>

            <h3>
              {t.outcome}
            </h3>

            <p>
              {data.result}
            </p>
          </div>

        </div>

        <div className="route-card">

          <div>
            <small>
              {t.liveProject}
            </small>

            <h3>
              {project.title}
            </h3>

            <p className="case-study-note">
              {t.liveDescription}
            </p>
          </div>

          <a
            className="btn primary magnetic"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.openWebsite}
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>
    </motion.section>
  );
}

function App() {
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);

  const t = translations[lang];
  const ui = uiCopy[lang];

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash;

      const match =
        hash.match(/^#project-(\d+)$/);

      setSelectedProject(
        match
          ? projects.find(
              (p) => p.id === match[1]
            ) || null
          : null
      );
    };

    sync();

    window.addEventListener(
      'hashchange',
      sync
    );

    return () =>
      window.removeEventListener(
        'hashchange',
        sync
      );
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    setActive(id);
    setMenu(false);
  };

  return (
    <div className="app">

      <CursorFX />

      <div className="grain" />

      {/* HEADER */}
      <header className="nav-wrap">

        <nav className="navbar shell">

          <button
            className="brand magnetic"
            onClick={() => scrollTo('home')}
            aria-label="Home"
          >
            <span>IN</span>
          </button>

          <div
            className={`nav-links ${
              menu ? 'open' : ''
            }`}
          >
            {nav.map(([id, label]) => (
              <button
                key={id}
                className={
                  active === id
                    ? 'active'
                    : ''
                }
                onClick={() =>
                  scrollTo(id)
                }
              >
                {ui.nav[id]}
              </button>
            ))}
          </div>

          <div className="nav-actions">

            <div className="lang-switch">

              <button
                className="lang-button"
                onClick={() =>
                  setLangOpen(
                    !langOpen
                  )
                }
                aria-label="Language"
              >
                {lang.toUpperCase()}

                <ChevronDown
                  size={14}
                  className={
                    langOpen
                      ? 'lang-arrow open'
                      : 'lang-arrow'
                  }
                />
              </button>

              {langOpen && (
                <div className="lang-dropdown">

                  {['en', 'ru', 'kz'].map(
                    (language) => (
                      <button
                        key={language}
                        className={
                          lang === language
                            ? 'lang-option active'
                            : 'lang-option'
                        }
                        onClick={() => {
                          setLang(
                            language
                          );
                          setLangOpen(
                            false
                          );
                        }}
                      >
                        {language.toUpperCase()}
                      </button>
                    )
                  )}

                </div>
              )}

            </div>

            <button
              className="mobile-menu"
              onClick={() =>
                setMenu((v) => !v)
              }
              aria-label="Menu"
            >
              {menu ? (
                <X />
              ) : (
                <Menu />
              )}
            </button>

          </div>

        </nav>

      </header>

      <main>

        {selectedProject ? (

          <ProjectCaseStudy
            project={selectedProject}
            lang={lang}
            onBack={() => {
              window.location.hash = '';
              setSelectedProject(null);
            }}
          />

        ) : (

          <>

            {/* HERO */}
            <section
              id="home"
              className="hero section-pad"
            >

              <div className="hero-glow" />

              <div className="shell hero-grid">

                <motion.div
                  className="hero-copy"
                  initial={{
                    opacity: 0,
                    x: -40
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  transition={{
                    duration: 0.9,
                    delay: 0.3
                  }}
                >

                  <div className="eyebrow">
                    <span className="pulse" />
                    {t.available}
                  </div>

                  <div className="hero-top">
                    {t.heroTop}
                  </div>

                  <h1>
                    ISLAM
                    <br />
                    <span>
                      NARYMBAY
                    </span>
                  </h1>

                  <div className="role">
                    {t.role}
                  </div>

                  <p>
                    {t.heroText}
                  </p>

                  <div className="hero-actions">

                    <button
                      className="btn primary magnetic"
                      onClick={() =>
                        scrollTo(
                          'projects'
                        )
                      }
                    >
                      {t.projects}
                      <ArrowUpRight
                        size={18}
                      />
                    </button>

                    <a
                      className="btn secondary magnetic"
                      href="/resume.pdf"
                      download
                    >
                      {t.cv}
                      <Download
                        size={17}
                      />
                    </a>

                  </div>

                  <div className="tech-mini">
                    <span>REACT</span>
                    <i>•</i>
                    <span>NEXT.JS</span>
                    <i>•</i>
                    <span>TAILWIND</span>
                    <i>•</i>
                    <span>FRONTEND</span>
                  </div>

                </motion.div>

                <motion.div
                  className="globe-wrap"
                  initial={{
                    opacity: 0,
                    scale: 0.65
                  }}
                  animate={{
                    opacity: 1,
                    scale: 0.9
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 0.2
                  }}
                >

                  <div className="orb-halo" />

                  <GlobeScene />

                  <div className="float-card based-card">
                    <Globe2 size={15} />
                    <b>{ui.basedTitle}</b>
                    <span>
                      {ui.basedLocation}
                    </span>
                  </div>

                  <div className="float-card available-card">
                    <span>
                      {ui.availabilityTitle}{' '}
                      <em>●</em>
                    </span>

                    <b>
                      {ui.availabilityDetail}
                    </b>
                  </div>

                  <div className="float-card exp-card">
                    <b>{ui.experienceCard}</b>

                    <span>
                      {ui.experienceDetail}
                    </span>
                  </div>

                </motion.div>

              </div>

              <div className="shell scroll-hint">
                <span>{ui.scroll}</span>
                <div />
              </div>

            </section>

            {/* STATS */}
            <section className="stats-shell shell">

              {ui.stats.map(
                (
                  [num, label],
                  i
                ) => {
                  const Icon = [Code2, Users, Rocket, Trophy][i];
                  return (
                  <motion.div
                    className="stat"
                    key={i}
                    whileHover={{
                      y: -5
                    }}
                  >

                    <div className="stat-icon">
                      <Icon size={20} />
                    </div>

                    <div>
                      <strong>
                        {num}
                      </strong>

                      <span>
                        {label}
                      </span>
                    </div>

                  </motion.div>
                  );
                }
              )}

            </section>

            {/* ABOUT */}
            <section
              id="about"
              className="section-pad"
            >

              <div className="shell about-grid glass-panel">

                <motion.div
                  className="portrait-frame"
                  initial={{
                    opacity: 0,
                    scale: 0.94
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1
                  }}
                  viewport={{
                    once: true,
                    amount: 0.4
                  }}
                >

                  <div
                    className="portrait-image"
                    style={{
                      backgroundImage:
                        `url('/islam-portrait.png')`
                    }}
                  />

                  <div className="portrait-overlay" />

                  <div className="portrait-sign">
                    Islam
                  </div>

                </motion.div>

                <motion.div
                  className="about-copy"
                  initial={{
                    opacity: 0,
                    y: 30
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true,
                    amount: 0.35
                  }}
                >

                  <div className="section-eyebrow">
                    {t.aboutEyebrow}
                  </div>

                  <h2>
                    {t.aboutTitle}
                  </h2>

                  <p>
                    {t.aboutText}
                  </p>

                  <button
                    className="text-link"
                    onClick={() =>
                      scrollTo(
                        'experience'
                      )
                    }
                  >
                    {t.more}
                    <ArrowDownRight
                      size={17}
                    />
                  </button>

                </motion.div>

                <div className="about-cards">

                  {ui.aboutCards.map(
                    (label, index) => {
                      const n = String(index + 1).padStart(2, '0');
                      const Icon = [Code2, Sparkles, Zap, Users][index];
                      return (
                      <motion.div
                        className="about-card"
                        key={n}
                        whileHover={{
                          y: -5,
                          borderColor:
                            'rgba(100,255,58,.6)'
                        }}
                      >

                        <span>
                          {n}
                        </span>

                        <div>
                          {label}
                        </div>

                        <Icon
                          size={22}
                        />

                      </motion.div>
                      );
                    }
                  )}

                </div>

              </div>

            </section>

            {/* SKILLS */}
            <section
              id="skills"
              className="section-pad"
            >

              <div className="shell">

                <div className="section-head">

                  <div>

                    <div className="section-eyebrow">
                      {ui.skillsEyebrow}
                    </div>

                    <h2>
                      {ui.skillsTitle}
                    </h2>

                  </div>

                  <div className="section-line" />

                </div>

                <div className="stack-grid">

                  {[
                    'HTML5',
                    'CSS3',
                    'JAVASCRIPT',
                    'TYPESCRIPT',
                    'REACT',
                    'NEXT.JS',
                    'TAILWIND',
                    'GSAP',
                    'GIT',
                    'FIGMA'
                  ].map(
                    (name) => (
                      <motion.div
                        className={`stack-item ${
                          name === 'REACT'
                            ? 'hot'
                            : ''
                        }`}
                        key={name}
                        whileHover={{
                          y: -8,
                          scale: 1.04
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 260
                        }}
                      >
                        {name}
                      </motion.div>
                    )
                  )}

                </div>

              </div>

            </section>

            {/* PROJECTS */}
            <section
              id="projects"
              className="section-pad"
            >

              <div className="shell">

                <div className="section-head">

                  <div>

                    <div className="section-eyebrow">
                      {t.featured}
                    </div>

                    <h2>
                      {ui.projectsTitle}
                    </h2>

                  </div>

                  <button className="small-link">
                    {t.allProjects}
                    <ArrowUpRight
                      size={15}
                    />
                  </button>

                </div>

                <div className="projects-grid">

                  {projects.map(
                    (p, i) => (
                      <motion.article
                        className="project-card"
                        key={p.id}
                        initial={{
                          opacity: 0,
                          y: 25
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0
                        }}
                        viewport={{
                          once: true,
                          amount: 0.25
                        }}
                        transition={{
                          delay: i * 0.08
                        }}
                        whileHover={{
                          y: -8
                        }}
                      >

                        <div className="project-number">
                          {p.id}
                        </div>

                        <div
                          className="project-image"
                          style={{
                            backgroundImage:
                              `linear-gradient(180deg, transparent 55%, #050807 100%), url('${p.image}')`
                          }}
                        />

                        <div className="project-body">

                          <h3>
                            {p.title}
                          </h3>

                          <p>
                            {t.projectsData[p.id].note}
                          </p>

                          <div className="tags">

                            {ui.projectTags[i].map(
                              (tag) => (
                                <span
                                  key={tag}
                                >
                                  {tag}
                                </span>
                              )
                            )}

                          </div>

                        </div>

                        <button
                          className="project-arrow"
                          onClick={() => {
                            setSelectedProject(
                              p
                            );

                            window.location.hash =
                              `project-${p.id}`;
                          }}
                          aria-label={`Open ${p.title}`}
                        >
                          <ArrowUpRight
                            size={20}
                          />
                        </button>

                      </motion.article>
                    )
                  )}

                </div>

              </div>

            </section>

            {/* EXPERIENCE */}
            <section
              id="experience"
              className="section-pad"
            >

              <div className="shell experience-grid">

                <div>

                  <div className="section-eyebrow">
                    {ui.experienceEyebrow}
                  </div>

                  <h2>
                    {ui.experienceTitle}
                  </h2>

                  <p className="muted">
                    {ui.experienceText}
                  </p>

                </div>

                <div className="timeline">

                  {ui.timeline.map(
                    ([date, title, text]) => (
                      <motion.div
                        className="timeline-row"
                        key={title}
                        initial={{
                          opacity: 0,
                          x: 20
                        }}
                        whileInView={{
                          opacity: 1,
                          x: 0
                        }}
                        viewport={{
                          once: true,
                          amount: 0.4
                        }}
                      >

                        <div className="timeline-dot" />

                        <div>

                          <small>
                            {date}
                          </small>

                          <h3>
                            {title}
                          </h3>

                          <p>
                            {text}
                          </p>

                        </div>

                      </motion.div>
                    )
                  )}

                </div>

              </div>

            </section>

            {/* TERMINAL */}
            <section className="section-pad terminal-section">

              <div className="shell terminal-wrap">

                <div className="terminal-title">
                  <TerminalSquare
                    size={18}
                  />

                  islam@portfolio

                  <span>
                    ~/
                  </span>
                </div>

                <div className="terminal-lines">

                  <p>
                    <span>$</span>{' '}
                    whoami
                  </p>

                  <p className="green">
                    Islam Narymbay — {ui.role}
                  </p>

                  <p>
                    <span>$</span>{' '}
                    skills
                  </p>

                  <p>
                    React · Next.js ·
                    JavaScript · Tailwind ·
                    GSAP · Git
                  </p>

                  <p>
                    <span>$</span>{' '}
                    status
                  </p>

                  <p className="green">
                    {ui.terminalStatus}
                  </p>

                  <p>
                    <span>$</span>{' '}
                    _
                  </p>

                </div>

              </div>

            </section>

            {/* CONTACT */}
            <section
              id="contact"
              className="section-pad contact-section"
            >

              <div className="shell contact-card">

                <div className="contact-copy">

                  <div className="section-eyebrow">
                    {ui.contactEyebrow}
                  </div>

                  <h2>
                    {ui.contactTitle}
                  </h2>

                  <p>
                    {ui.contactText}
                  </p>

                </div>

                <a
                  className="btn primary huge"
                  href="https://t.me/issslmm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.contactMe}
                  <Send size={18} />
                </a>

              </div>

              <div className="contact-glow" />

            </section>

          </>
        )}

      </main>

      {/* FOOTER */}
      <footer className="footer shell">

        <div className="footer-brand">

          <button
            className="brand"
            onClick={() =>
              scrollTo('home')
            }
          >
            <span>
              IN
            </span>
          </button>

          <div>

            <strong>
              ISLAM NARYMBAY
            </strong>

            <span>
              {ui.role}
            </span>

          </div>

          <small>
            {ui.rights}
          </small>

        </div>

        {/* NAVIGATION */}
        <div className="footer-col">

          <b>
            {ui.footerNav}
          </b>

          {nav.slice(1).map(
            ([id, label]) => (
              <button
                key={id}
                onClick={() =>
                  scrollTo(id)
                }
              >
                {ui.nav[id]}
              </button>
            )
          )}

        </div>

        {/* CONTACTS */}
        <div className="footer-col">

          <b>
            {ui.footerContacts}
          </b>

          <a
            href="tel:+77082780760"
            aria-label="Call Islam Narymbay"
          >
            <Phone size={15} />
            +7 (708) 278-07-60
          </a>

          <a
            href="mailto:islam.narymbay@mail.ru"
            aria-label="Email Islam Narymbay"
          >
            <Mail size={15} />
            islam.narymbay@mail.ru
          </a>

          <a
            href="https://t.me/issslmm"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram @issslmm"
          >
            <Send size={15} />
            @issslmm
          </a>

          <a
            href="https://wa.me/77082780760"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <MessageCircle
              size={15}
            />
            WhatsApp
          </a>

        </div>

        {/* FOLLOW ME */}
        <div className="footer-col">

          <b>
            {ui.footerFollow}
          </b>

          <div className="social-row">

            <a
              href="https://github.com/isssllm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href="https://t.me/issslmm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
            >
              <Send />
            </a>

            <a
              href="https://wa.me/77082780760"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle />
            </a>

            <a
              href="mailto:islam.narymbay@mail.ru"
              aria-label="Email"
            >
              <Mail />
            </a>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;
