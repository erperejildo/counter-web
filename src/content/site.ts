import type { SiteLocale } from '@/types/site'

export const APP_LINKS = {
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.axislabs.counter',
  appStoreUrl: 'https://apps.apple.com/app/id6819355505',
  youtubeEnId: 'RvqCQKURz6o',
  youtubeEsId: '3-H1Y6SVTg4',
  supportEmail: 'drodriguez.apps@gmail.com',
  buyMeACoffeeUrl: 'https://buymeacoffee.com/drodriguezz',
  developerName: 'Axis Lab',
  domain: 'https://counter-app.eu',
} as const

export interface FeatureItem {
  id: string
  badge: string
  title: string
  description: string
}

export interface StepItem {
  number: string
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface PlaceholderSpec {
  width: number
  height: number
  description: string
  suggestedFile: string
}

export interface LegalSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface SiteContent {
  meta: {
    skipLink: string
    navLabel: string
    languageLabel: string
    openMenu: string
    closeMenu: string
  }
  nav: {
    home: string
    features: string
    faq: string
    privacy: string
    terms: string
  }
  store: {
    groupLabel: string
    androidLabel: string
    iosLabel: string
  }
  footer: {
    summary: string
    productHeading: string
    legalHeading: string
    supportHeading: string
    buyMeACoffeeLabel: string
    rightsText: string
  }
  home: {
    eyebrow: string
    h1: string
    subtitle: string
    heroPlaceholder: PlaceholderSpec
    trustItems: string[]
    featuresEyebrow: string
    featuresTitle: string
    featuresIntro: string
    features: FeatureItem[]
    featuresCta: string
    lifestyleEyebrow: string
    lifestyleTitle: string
    lifestyleIntro: string
    lifestylePlaceholders: PlaceholderSpec[]
    stepsEyebrow: string
    stepsTitle: string
    steps: StepItem[]
    videoEyebrow: string
    videoTitle: string
    videoIntro: string
    videoTitleAttr: string
    faqEyebrow: string
    faqTitle: string
    faqCta: string
    faqs: FaqItem[]
    finalCtaTitle: string
    finalCtaBody: string
  }
  featuresPage: {
    eyebrow: string
    h1: string
    intro: string
    groups: {
      title: string
      description: string
      bullets: string[]
      placeholder: PlaceholderSpec
    }[]
    useCasesTitle: string
    useCases: { title: string; detail: string }[]
    ctaTitle: string
    ctaBody: string
  }
  faqPage: {
    eyebrow: string
    h1: string
    intro: string
    items: FaqItem[]
    supportTitle: string
    supportBody: string
  }
  privacyPage: {
    eyebrow: string
    h1: string
    updated: string
    intro: string
    sections: LegalSection[]
  }
  termsPage: {
    eyebrow: string
    h1: string
    updated: string
    intro: string
    sections: LegalSection[]
  }
}

export const SITE_CONTENT: Record<SiteLocale, SiteContent> = {
  en: {
    meta: {
      skipLink: 'Skip to main content',
      navLabel: 'Main navigation',
      languageLabel: 'Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    nav: {
      home: 'Home',
      features: 'Features',
      faq: 'FAQ',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    store: {
      groupLabel: 'Download Counter on Google Play or App Store',
      androidLabel: 'Get it on Google Play',
      iosLabel: 'Download on the App Store',
    },
    footer: {
      summary:
        'A fast, 100% free, ad-free tally counter and habit tracker built by Axis Lab for iOS and Android.',
      productHeading: 'Product',
      legalHeading: 'Legal',
      supportHeading: 'Support',
      buyMeACoffeeLabel: 'Buy Me a Coffee',
      rightsText: 'All rights reserved.',
    },
    home: {
      eyebrow: '100% Free · Zero Ads · Works Offline',
      h1: 'Count anything in one tap — right from your home screen.',
      subtitle:
        'Counter is a clean, distraction-free tally counter app for workouts, daily habits, inventory, and event attendance. No banners, no paywalls, and no account required.',
      heroPlaceholder: {
        width: 1080,
        height: 1920,
        description:
          'App screenshot: Counter home screen showing multiple color-coded counters with large + / - buttons, goal progress, and folder grouping.',
        suggestedFile: 'src/assets/screenshot-home.webp',
      },
      trustItems: [
        '100% free & ad-free',
        'Interactive iOS & Android widgets',
        'Offline-first local storage',
        'High-contrast WCAG AA+ design',
      ],
      featuresEyebrow: 'Built for speed & focus',
      featuresTitle: 'Everything you need to keep an accurate tally',
      featuresIntro:
        'Designed with generous tap targets, crisp typography, and tactile feedback so counting feels effortless anywhere.',
      features: [
        {
          id: 'widgets',
          badge: 'Widgets',
          title: 'Interactive Home Screen Widgets',
          description:
            'Increment or decrement directly from your iOS or Android home screen without opening the app. Bind each widget to a specific counter.',
        },
        {
          id: 'pocket',
          badge: 'Hands-free',
          title: 'Volume-Button Pocket Mode',
          description:
            'Count without looking at your screen using your phone’s physical volume buttons, paired with optional low-latency click sounds or mute.',
        },
        {
          id: 'controls',
          badge: 'Precision',
          title: 'Custom Steps, Limits & Goals',
          description:
            'Set custom step increments (+5, -2, +10), starting values, negative floor limits, and target goals that either stop or auto-reset and log milestones.',
        },
        {
          id: 'sharing',
          badge: 'Collaboration',
          title: 'Live Shared Counters (Up to 5)',
          description:
            'Share any counter with an 8-character code or link. Up to 5 people can count simultaneously with fast, debounced cloud sync.',
        },
        {
          id: 'history',
          badge: 'Audit Log',
          title: 'Timestamped Tap History',
          description:
            'Review when each increment or decrement happened with a clean, timestamped log so you never lose track of a count.',
        },
        {
          id: 'privacy',
          badge: 'Private',
          title: 'No Ads, No Tracking, Offline Ready',
          description:
            'Start counting immediately with no sign-up. Your counters live on your device and work offline; sign in only when you choose to share.',
        },
      ],
      featuresCta: 'Explore all features',
      lifestyleEyebrow: 'Made for real life',
      lifestyleTitle: 'From gym sets to venue headcounts',
      lifestyleIntro: 'See how Counter fits into daily routines, events, and team workflows.',
      lifestylePlaceholders: [
        {
          width: 800,
          height: 600,
          description:
            'Lifestyle photo: Athlete or gym-goer resting between sets, tapping a Counter home screen widget on their phone.',
          suggestedFile: 'src/assets/lifestyle-fitness.webp',
        },
        {
          width: 800,
          height: 600,
          description:
            'Lifestyle photo: Event coordinator or staff member at a venue entrance counting attendance with one hand using Counter.',
          suggestedFile: 'src/assets/lifestyle-event.webp',
        },
        {
          width: 800,
          height: 600,
          description:
            'Lifestyle photo: Small shop or warehouse worker checking stock shelves with a shared Counter tally on mobile.',
          suggestedFile: 'src/assets/lifestyle-inventory.webp',
        },
      ],
      stepsEyebrow: 'How it works',
      stepsTitle: 'Start counting in seconds',
      steps: [
        {
          number: '01',
          title: 'Create your counter',
          description:
            'Pick a title, color, step size, and optional goal or folder—no account needed.',
        },
        {
          number: '02',
          title: 'Pin a home screen widget',
          description:
            'Add a Counter widget to your home screen to tap + or − without unlocking into the app.',
        },
        {
          number: '03',
          title: 'Share or review history',
          description:
            'Invite up to 5 people with an 8-character code when counting together, or check your timestamped tap log.',
        },
      ],
      videoEyebrow: 'Watch in action',
      videoTitle: 'See Counter in 60 seconds',
      videoIntro:
        'A quick walkthrough of creating counters, pinning home screen widgets, and counting hands-free.',
      videoTitleAttr: 'Counter app promotional video in English',
      faqEyebrow: 'Common questions',
      faqTitle: 'Frequently asked questions',
      faqCta: 'Read full FAQ & guide',
      faqs: [
        {
          question: 'Is Counter really free and ad-free?',
          answer:
            'Yes. Counter is 100% free with zero banner ads, zero interstitials, and no subscriptions. If you enjoy it, you can optionally support development via Buy Me a Coffee.',
        },
        {
          question: 'Do I need an account to use Counter?',
          answer:
            'No. All local counters work offline without any sign-in. You only sign in (with Google, Apple, or email) if you want to create or join a live shared counter.',
        },
        {
          question: 'Can I count directly from my home screen?',
          answer:
            'Yes. Both Android and iOS support interactive home screen widgets with dedicated + and − buttons, and you can choose which counter each widget displays.',
        },
        {
          question: 'How does volume-button pocket mode work?',
          answer:
            'Inside a counter, you can enable hardware volume-key counting so pressing Volume Up or Volume Down increments or decrements without looking at the screen.',
        },
      ],
      finalCtaTitle: 'Ready for a cleaner way to count?',
      finalCtaBody: 'Download Counter free on Google Play or the App Store—zero ads, zero clutter.',
    },
    featuresPage: {
      eyebrow: 'Features & Capabilities',
      h1: 'Built for everyday counting, teams, and focus',
      intro:
        'Every detail in Counter—from 48dp+ touch targets to debounced cloud sync—is engineered to be fast, legible, and dependable.',
      groups: [
        {
          title: 'Interactive Home Screen Widgets (iOS & Android)',
          description:
            'Update counts without opening the app. Each widget binds to a specific counter and syncs bidirectionally with the app.',
          bullets: [
            'Dedicated + and − buttons right on your home screen',
            'Supports multiple independent widgets for different counters',
            'Respects your counter’s step sizes, negative limits, and goals',
          ],
          placeholder: {
            width: 900,
            height: 640,
            description:
              'App screenshot: Phone home screen displaying two interactive Counter widgets side by side (e.g. Water Glasses and Gym Sets).',
            suggestedFile: 'src/assets/screenshot-widgets.webp',
          },
        },
        {
          title: 'Pocket Mode, Sound & Classic Clicker Feel',
          description: 'Count eyes-free in your pocket or enjoy tactile visual and audio feedback.',
          bullets: [
            'Physical volume-button counting for discreet or eyes-free tallies',
            'Low-latency click sound effects with per-counter mute option',
            'Choice between Modern Clean Cards and Classic Mechanical Tally Clicker',
          ],
          placeholder: {
            width: 900,
            height: 640,
            description:
              'App screenshot: Counter detail screen showing Classic Mechanical rolling digit drums, volume-button mode toggle, and tap history.',
            suggestedFile: 'src/assets/screenshot-detail.webp',
          },
        },
        {
          title: 'Folders, Goals & Timestamped Audit Log',
          description:
            'Organize dozens of counters cleanly and track every change with confidence.',
          bullets: [
            'Group counters into folders with a global folder goal breakdown',
            'Goal counters that automatically log milestones and reset to start',
            'Timestamped tap history showing when every change occurred',
          ],
          placeholder: {
            width: 900,
            height: 640,
            description:
              'App screenshot: Folder view and timestamped audit log modal showing recent +1 / -1 entries.',
            suggestedFile: 'src/assets/screenshot-history.webp',
          },
        },
        {
          title: 'Real-Time Shared Counters',
          description:
            'Coordinate headcounts, inventory checks, or team scores live across devices.',
          bullets: [
            'Share with an 8-character uppercase code or direct deep link',
            'Up to 5 concurrent members per shared counter',
            '2-second debounced sync with conflict-safe atomic updates',
          ],
          placeholder: {
            width: 900,
            height: 640,
            description:
              'App screenshot: Share Counter dialog displaying the 8-character invite code, copy link button, and connected members list.',
            suggestedFile: 'src/assets/screenshot-share.webp',
          },
        },
      ],
      useCasesTitle: 'Who uses Counter every day?',
      useCases: [
        {
          title: 'Fitness & Habits',
          detail: 'Track workout reps, sets, running laps, daily water glasses, and streaks.',
        },
        {
          title: 'Events & Attendance',
          detail: 'Count venue capacity, passengers, class attendance, or church ushers.',
        },
        {
          title: 'Retail & Inventory',
          detail: 'Run quick stock counts and warehouse tallies with shared team counters.',
        },
        {
          title: 'Games & Sports',
          detail: 'Keep board game scores, tennis points, or referee match tallies.',
        },
      ],
      ctaTitle: 'Try Counter today — completely free',
      ctaBody: 'Available for Android and iOS with no ads or subscriptions.',
    },
    faqPage: {
      eyebrow: 'Help & Guide',
      h1: 'Frequently asked questions about Counter',
      intro:
        'Answers about widgets, offline storage, shared counters, and privacy in Counter by Axis Lab.',
      items: [
        {
          question: 'Is Counter completely free? Are there any ads or in-app purchases?',
          answer:
            'Counter is 100% free and completely ad-free. There are no paywalls, subscriptions, or forced ads. Optional support via Buy Me a Coffee is available if you want to help fund development.',
        },
        {
          question: 'How do I add a Counter widget to my home screen?',
          answer:
            'On Android, open the 3-dot menu on any counter card and tap "Add to Home Screen", or add it from your launcher’s widget picker. On iOS, long-press your home screen, tap +, search for Counter, and select which counter the widget should display.',
        },
        {
          question: 'Does Counter work without an internet connection?',
          answer:
            'Yes. All your local counters are stored directly on your device and work completely offline. Internet is only needed when you create or update a shared multi-user counter.',
        },
        {
          question: 'How do shared counters work and how many people can join?',
          answer:
            'Sign in with Google, Apple (iOS), or email, then tap Share on any counter to generate an 8-character code or link. Up to 5 members can join and update the count in real time.',
        },
        {
          question: 'Can I count using my phone’s volume buttons?',
          answer:
            'Yes. Open a counter’s detail view and enable volume-button counting to increment or decrement without looking at the screen—ideal for pocket counting at events or workouts.',
        },
        {
          question: 'How can I contact support or report a bug?',
          answer:
            'Email us anytime at drodriguez.apps@gmail.com or use the Contact Support option inside the app’s Options screen.',
        },
      ],
      supportTitle: 'Still have a question?',
      supportBody:
        'Write to us directly at drodriguez.apps@gmail.com and we will be happy to help.',
    },
    privacyPage: {
      eyebrow: 'Legal',
      h1: 'Privacy Policy',
      updated: 'Last updated: December 2, 2026',
      intro:
        'Axis Lab (“we”, “our”, “us”) built Counter as a free, ad-free mobile application for iOS and Android. This Privacy Policy explains what data Counter processes and how it is protected.',
      sections: [
        {
          heading: '1. Offline-First Local Data',
          paragraphs: [
            'By default, Counter stores your counters, folders, preferences, and tap history locally on your device. You do not need to create an account to use the app, and we do not collect or sell your personal counting data.',
          ],
        },
        {
          heading: '2. Zero Ads and Zero Ad Tracking',
          paragraphs: [
            'Counter contains no third-party advertising SDKs, no ad banners, and no behavioral ad tracking.',
          ],
        },
        {
          heading: '3. Optional Shared Counters & Authentication',
          paragraphs: [
            'If you choose to share a counter or join someone else’s shared counter, you will be asked to sign in via Supabase Authentication (using Google, Apple on iOS, or email).',
          ],
          bullets: [
            'Authentication identifiers (such as your email or provider user ID) are used solely to authenticate your session and manage membership in shared counters (up to 5 members per counter).',
            'Shared counter values and member associations are stored securely in Supabase with Row-Level Security (RLS) so only authorized members of that counter can read or update it.',
          ],
        },
        {
          heading: '4. Data Retention & Deletion',
          paragraphs: [
            'Local counters are deleted immediately when you delete them in the app or uninstall Counter. If you signed in for shared counters and wish to delete your account and associated cloud data, email drodriguez.apps@gmail.com and we will process your request promptly.',
          ],
        },
        {
          heading: '5. Contact Us',
          paragraphs: [
            'If you have any questions about this Privacy Policy, contact Axis Lab at drodriguez.apps@gmail.com.',
          ],
        },
      ],
    },
    termsPage: {
      eyebrow: 'Legal',
      h1: 'Terms of Service',
      updated: 'Last updated: December 2, 2026',
      intro:
        'These Terms of Service govern your use of the Counter mobile application and the counter-app.eu website provided by Axis Lab.',
      sections: [
        {
          heading: '1. Acceptance of Terms',
          paragraphs: [
            'By downloading or using Counter, you agree to these Terms of Service. If you do not agree, please do not use the application or website.',
          ],
        },
        {
          heading: '2. License & Permitted Use',
          paragraphs: [
            'Axis Lab grants you a personal, non-exclusive, non-transferable, revocable license to use Counter on iOS and Android devices for lawful personal or business counting purposes.',
          ],
        },
        {
          heading: '3. Shared Counters & User Conduct',
          paragraphs: [
            'When using shared counters, you are responsible for the titles, descriptions, and invite codes you share. Do not use shared counters to transmit unlawful, abusive, or harmful content.',
          ],
        },
        {
          heading: '4. Availability & Disclaimer',
          paragraphs: [
            'Counter is provided “as is” without warranties of any kind. While we strive for reliable local persistence and cloud synchronization, Axis Lab is not liable for data loss caused by device failure, OS updates, or network interruptions.',
          ],
        },
        {
          heading: '5. Contact',
          paragraphs: [
            'For questions regarding these Terms of Service, contact Axis Lab at drodriguez.apps@gmail.com.',
          ],
        },
      ],
    },
  },
  es: {
    meta: {
      skipLink: 'Ir al contenido principal',
      navLabel: 'Navegación principal',
      languageLabel: 'Idioma',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    nav: {
      home: 'Inicio',
      features: 'Funciones',
      faq: 'Preguntas frecuentes',
      privacy: 'Política de privacidad',
      terms: 'Términos de uso',
    },
    store: {
      groupLabel: 'Descargar Counter en Google Play o App Store',
      androidLabel: 'Disponible en Google Play',
      iosLabel: 'Descárgalo en el App Store',
    },
    footer: {
      summary:
        'App contador de clics y hábitos 100% gratis y sin anuncios, creada por Axis Lab para iOS y Android.',
      productHeading: 'Producto',
      legalHeading: 'Legal',
      supportHeading: 'Soporte',
      buyMeACoffeeLabel: 'Invítame a un café',
      rightsText: 'Todos los derechos reservados.',
    },
    home: {
      eyebrow: '100% Gratis · Sin anuncios · Funciona sin conexión',
      h1: 'Cuenta cualquier cosa en un toque, directo desde tu pantalla de inicio.',
      subtitle:
        'Counter es una app contador digital limpia y sin distracciones para entrenamientos, hábitos diarios, inventario y control de aforo. Sin banners, sin suscripciones y sin registro obligatorio.',
      heroPlaceholder: {
        width: 1080,
        height: 1920,
        description:
          'Captura de la app: pantalla principal de Counter mostrando varios contadores de colores con botones grandes de + y −, metas y carpetas.',
        suggestedFile: 'src/assets/screenshot-home-es.webp',
      },
      trustItems: [
        '100% gratis y sin anuncios',
        'Widgets interactivos en iOS y Android',
        'Funciona sin conexión a internet',
        'Diseño de alto contraste WCAG AA+',
      ],
      featuresEyebrow: 'Pensado para ir rápido',
      featuresTitle: 'Todo lo que necesitas para llevar la cuenta sin fallos',
      featuresIntro:
        'Diseñado con botones amplios, tipografía clara y respuesta táctil y sonora para contar cómodamente en cualquier lugar.',
      features: [
        {
          id: 'widgets',
          badge: 'Widgets',
          title: 'Widgets interactivos en pantalla de inicio',
          description:
            'Suma o resta directamente desde la pantalla de inicio de tu móvil iOS o Android sin abrir la app. Elige qué contador muestra cada widget.',
        },
        {
          id: 'pocket',
          badge: 'Sin mirar',
          title: 'Modo bolsillo con botones de volumen',
          description:
            'Cuenta sin mirar la pantalla usando los botones físicos de volumen de tu móvil, con sonido de clic opcional o modo silencio.',
        },
        {
          id: 'controls',
          badge: 'Precisión',
          title: 'Intervalos, límites y objetivos',
          description:
            'Configura saltos personalizados (+5, -2, +10), valor inicial, límite negativo y metas que detienen el conteo o reinician sumando objetivos.',
        },
        {
          id: 'sharing',
          badge: 'En equipo',
          title: 'Contadores compartidos en directo (hasta 5)',
          description:
            'Comparte cualquier contador con un código de 8 caracteres o enlace. Hasta 5 personas pueden contar a la vez con sincronización en tiempo real.',
        },
        {
          id: 'history',
          badge: 'Historial',
          title: 'Registro con fecha y hora',
          description:
            'Consulta cuándo se realizó cada incremento o decremento gracias al historial cronológico de toques.',
        },
        {
          id: 'privacy',
          badge: 'Privacidad',
          title: 'Sin anuncios, sin rastreo y offline',
          description:
            'Empieza a contar al instante sin crear cuenta. Tus datos se guardan en tu dispositivo; inicia sesión solo si quieres compartir un contador.',
        },
      ],
      featuresCta: 'Ver todas las funciones',
      lifestyleEyebrow: 'En tu día a día',
      lifestyleTitle: 'Del gimnasio al control de aforo o almacén',
      lifestyleIntro: 'Así encaja Counter en rutinas diarias, eventos y trabajo en equipo.',
      lifestylePlaceholders: [
        {
          width: 800,
          height: 600,
          description:
            'Foto de uso real: persona entrenando en el gimnasio entre series, tocando el widget de Counter en su móvil.',
          suggestedFile: 'src/assets/lifestyle-fitness.webp',
        },
        {
          width: 800,
          height: 600,
          description:
            'Foto de uso real: coordinador o personal de acceso en la entrada de un evento contando asistentes con una mano usando Counter.',
          suggestedFile: 'src/assets/lifestyle-event.webp',
        },
        {
          width: 800,
          height: 600,
          description:
            'Foto de uso real: persona revisando existencias en estanterías de una tienda o almacén con un contador compartido.',
          suggestedFile: 'src/assets/lifestyle-inventory.webp',
        },
      ],
      stepsEyebrow: 'Cómo funciona',
      stepsTitle: 'Empieza a contar en segundos',
      steps: [
        {
          number: '01',
          title: 'Crea tu contador',
          description:
            'Elige nombre, color, intervalo de salto y una meta o carpeta opcional, sin necesidad de registrarte.',
        },
        {
          number: '02',
          title: 'Añade el widget a tu inicio',
          description:
            'Coloca un widget de Counter en tu pantalla de inicio para pulsar + o − sin entrar en la aplicación.',
        },
        {
          number: '03',
          title: 'Comparte o revisa el historial',
          description:
            'Invita hasta a 5 personas con un código de 8 caracteres para contar juntos o consulta el registro de toques.',
        },
      ],
      videoEyebrow: 'En vídeo',
      videoTitle: 'Descubre Counter en 60 segundos',
      videoIntro:
        'Un repaso rápido para crear contadores, fijar widgets interactivos y contar con los botones de volumen.',
      videoTitleAttr: 'Vídeo promocional de Counter en español',
      faqEyebrow: 'Dudas habituales',
      faqTitle: 'Preguntas frecuentes',
      faqCta: 'Ver todas las preguntas y guía',
      faqs: [
        {
          question: '¿Counter es gratis de verdad y sin publicidad?',
          answer:
            'Sí. Counter es 100% gratuito, sin banners, sin anuncios a pantalla completa y sin suscripciones. Si te resulta útil, puedes apoyar el proyecto en Buy Me a Coffee.',
        },
        {
          question: '¿Hace falta registrarse para usar la app?',
          answer:
            'No. Todos los contadores locales funcionan sin conexión y sin cuenta. Solo necesitas iniciar sesión (con Google, Apple o correo) si quieres crear o unirte a un contador compartido.',
        },
        {
          question: '¿Se puede contar desde el widget de la pantalla de inicio?',
          answer:
            'Sí. Tanto en Android como en iOS puedes colocar widgets interactivos con botones + y − y elegir qué contador mostrar en cada uno.',
        },
        {
          question: '¿Cómo funciona el conteo con los botones de volumen?',
          answer:
            'Dentro de la vista de un contador puedes activar el modo de botones de volumen para sumar o restar sin mirar la pantalla, ideal para llevar el móvil en el bolsillo.',
        },
      ],
      finalCtaTitle: '¿Listo para contar sin distracciones?',
      finalCtaBody:
        'Descarga Counter gratis en Google Play o App Store: sin anuncios ni complicaciones.',
    },
    featuresPage: {
      eyebrow: 'Funciones y detalles',
      h1: 'Diseñado para contar rápido, solo o en equipo',
      intro:
        'Cada detalle de Counter —desde botones amplios de 48dp+ hasta la sincronización en tiempo real— está pensado para ser claro, rápido y fiable.',
      groups: [
        {
          title: 'Widgets interactivos en pantalla de inicio (iOS y Android)',
          description:
            'Actualiza tus recuentos sin abrir la aplicación. Cada widget se vincula a un contador concreto y se sincroniza en ambos sentidos.',
          bullets: [
            'Botones + y − dedicados en tu pantalla principal',
            'Múltiples widgets independientes para distintos contadores',
            'Respeta tus saltos personalizados, límites negativos y metas',
          ],
          placeholder: {
            width: 900,
            height: 640,
            description:
              'Captura de la app: pantalla de inicio del móvil con dos widgets interactivos de Counter juntos (por ejemplo, Vasos de agua y Series).',
            suggestedFile: 'src/assets/screenshot-widgets-es.webp',
          },
        },
        {
          title: 'Modo bolsillo, sonido y estilo clásico mecánico',
          description:
            'Cuenta sin mirar la pantalla o disfruta de una respuesta visual y sonora cuidada.',
          bullets: [
            'Conteo con botones físicos de volumen para usar sin mirar',
            'Sonido de clic de baja latencia con opción de silencio por contador',
            'Elige entre tarjeta moderna limpia o contador mecánico clásico',
          ],
          placeholder: {
            width: 900,
            height: 640,
            description:
              'Captura de la app: vista detalle del contador mostrando el diseño mecánico clásico, el interruptor de botones de volumen y el historial.',
            suggestedFile: 'src/assets/screenshot-detail-es.webp',
          },
        },
        {
          title: 'Carpetas, metas e historial con fecha y hora',
          description:
            'Organiza decenas de contadores fácilmente y revisa cada cambio con total seguridad.',
          bullets: [
            'Agrupa contadores en carpetas con progreso global de objetivos',
            'Contador de metas que registra cada objetivo cumplido y reinicia',
            'Historial cronológico con la hora exacta de cada toque',
          ],
          placeholder: {
            width: 900,
            height: 640,
            description:
              'Captura de la app: vista por carpetas e historial cronológico mostrando registros recientes de +1 y −1.',
            suggestedFile: 'src/assets/screenshot-history-es.webp',
          },
        },
        {
          title: 'Contadores compartidos en tiempo real',
          description:
            'Coordina controles de aforo, inventarios o marcadores entre varios móviles.',
          bullets: [
            'Comparte mediante código de 8 caracteres o enlace directo',
            'Hasta 5 participantes simultáneos por contador compartido',
            'Sincronización segura con actualizaciones atómicas sin conflictos',
          ],
          placeholder: {
            width: 900,
            height: 640,
            description:
              'Captura de la app: diálogo de compartir contador con código de 8 caracteres, botón de copiar enlace y lista de participantes.',
            suggestedFile: 'src/assets/screenshot-share-es.webp',
          },
        },
      ],
      useCasesTitle: '¿Para qué se usa Counter cada día?',
      useCases: [
        {
          title: 'Deporte y hábitos',
          detail: 'Series de gimnasio, flexiones, vueltas, vasos de agua y rachas diarias.',
        },
        {
          title: 'Eventos y aforo',
          detail: 'Control de asistencia en eventos, aulas, autobuses o accesos.',
        },
        {
          title: 'Comercios e inventario',
          detail: 'Recuento rápido de existencias y stock en equipo desde el móvil.',
        },
        {
          title: 'Juegos y partidos',
          detail: 'Puntuación de juegos de mesa, tenis, pádel o arbitraje.',
        },
      ],
      ctaTitle: 'Prueba Counter hoy mismo, gratis',
      ctaBody: 'Disponible en Android e iOS sin anuncios ni suscripciones.',
    },
    faqPage: {
      eyebrow: 'Ayuda y guía',
      h1: 'Preguntas frecuentes sobre Counter',
      intro:
        'Resolvemos las dudas más comunes sobre widgets, uso sin conexión, contadores compartidos y privacidad en Counter de Axis Lab.',
      items: [
        {
          question: '¿Counter es totalmente gratis? ¿Tiene anuncios o compras integradas?',
          answer:
            'Counter es 100% gratis y completamente libre de publicidad. No hay muros de pago ni suscripciones. Si quieres apoyar el desarrollo, tienes un enlace voluntario a Buy Me a Coffee.',
        },
        {
          question: '¿Cómo añado un widget de Counter a mi pantalla de inicio?',
          answer:
            'En Android, abre el menú de tres puntos de cualquier contador y pulsa «Añadir a la pantalla de inicio», o añádelo desde el selector de widgets. En iOS, mantén pulsada la pantalla de inicio, toca +, busca Counter y elige qué contador mostrar.',
        },
        {
          question: '¿Funciona Counter sin conexión a internet?',
          answer:
            'Sí. Todos tus contadores locales se guardan en tu dispositivo y funcionan sin internet. Solo necesitas conexión cuando creas o actualizas un contador compartido.',
        },
        {
          question: '¿Cómo funcionan los contadores compartidos y cuánta gente puede unirse?',
          answer:
            'Inicia sesión con Google, Apple (iOS) o correo electrónico y pulsa Compartir en un contador para generar un código de 8 caracteres o un enlace. Pueden unirse hasta 5 personas a la vez.',
        },
        {
          question: '¿Puedo contar con los botones de volumen del móvil?',
          answer:
            'Sí. Abre la vista detalle del contador y activa el conteo con botones de volumen para sumar o restar sin mirar la pantalla, ideal para llevar el móvil en el bolsillo.',
        },
        {
          question: '¿Cómo contacto con soporte o informo de un fallo?',
          answer:
            'Escríbenos cuando quieras a drodriguez.apps@gmail.com o usa la opción de contacto dentro de Ajustes en la aplicación.',
        },
      ],
      supportTitle: '¿Tienes otra duda?',
      supportBody: 'Escríbenos a drodriguez.apps@gmail.com y te ayudaremos encantados.',
    },
    privacyPage: {
      eyebrow: 'Legal',
      h1: 'Política de privacidad',
      updated: 'Última actualización: 2 de diciembre de 2026',
      intro:
        'Axis Lab («nosotros») ha desarrollado Counter como una aplicación móvil gratuita y sin anuncios para iOS y Android. Esta Política de privacidad explica qué datos trata Counter y cómo se protegen.',
      sections: [
        {
          heading: '1. Almacenamiento local sin conexión',
          paragraphs: [
            'Por defecto, Counter guarda tus contadores, carpetas, preferencias e historial de toques de forma local en tu dispositivo. No necesitas crear una cuenta para usar la app y no recopilamos ni vendemos tus datos personales de conteo.',
          ],
        },
        {
          heading: '2. Cero anuncios y cero rastreo publicitario',
          paragraphs: [
            'Counter no incluye SDKs de publicidad de terceros, banners ni rastreo con fines publicitarios.',
          ],
        },
        {
          heading: '3. Contadores compartidos e inicio de sesión opcional',
          paragraphs: [
            'Si decides compartir un contador o unirte al de otra persona, se te pedirá iniciar sesión mediante Supabase Authentication (con Google, Apple en iOS o correo electrónico).',
          ],
          bullets: [
            'Los identificadores de autenticación (como tu correo o ID de usuario) se usan únicamente para validar tu sesión y gestionar el acceso en contadores compartidos (hasta 5 miembros por contador).',
            'Los valores de los contadores compartidos y sus miembros se almacenan de forma segura en Supabase con políticas de seguridad a nivel de fila (RLS) para que solo los participantes autorizados puedan leerlos o modificarlos.',
          ],
        },
        {
          heading: '4. Conservación y eliminación de datos',
          paragraphs: [
            'Los contadores locales se eliminan al instante cuando los borras en la app o desinstalas Counter. Si iniciaste sesión para usar contadores compartidos y deseas eliminar tu cuenta y los datos asociados en la nube, escribe a drodriguez.apps@gmail.com y atenderemos tu solicitud con rapidez.',
          ],
        },
        {
          heading: '5. Contacto',
          paragraphs: [
            'Si tienes cualquier pregunta sobre esta Política de privacidad, puedes contactar con Axis Lab en drodriguez.apps@gmail.com.',
          ],
        },
      ],
    },
    termsPage: {
      eyebrow: 'Legal',
      h1: 'Términos de uso',
      updated: 'Última actualización: 2 de diciembre de 2026',
      intro:
        'Estos Términos de uso regulan el uso de la aplicación móvil Counter y del sitio web counter-app.eu ofrecidos por Axis Lab.',
      sections: [
        {
          heading: '1. Aceptación de los términos',
          paragraphs: [
            'Al descargar o utilizar Counter aceptas estos Términos de uso. Si no estás de acuerdo, por favor no utilices la aplicación ni el sitio web.',
          ],
        },
        {
          heading: '2. Licencia y uso permitido',
          paragraphs: [
            'Axis Lab te concede una licencia personal, no exclusiva, intransferible y revocable para utilizar Counter en dispositivos iOS y Android con fines lícitos, personales o profesionales.',
          ],
        },
        {
          heading: '3. Contadores compartidos y conducta',
          paragraphs: [
            'Al utilizar contadores compartidos, eres responsable de los títulos, descripciones y códigos que compartes. No utilices la función compartida para difundir contenido ilícito, ofensivo o dañino.',
          ],
        },
        {
          heading: '4. Disponibilidad y limitación de responsabilidad',
          paragraphs: [
            'Counter se ofrece «tal cual», sin garantías de ningún tipo. Aunque trabajamos para ofrecer una persistencia local y sincronización fiable, Axis Lab no se hace responsable de pérdidas de datos derivadas de fallos del dispositivo, actualizaciones del sistema o cortes de red.',
          ],
        },
        {
          heading: '5. Contacto',
          paragraphs: [
            'Para cualquier consulta sobre estos Términos de uso, escribe a Axis Lab a drodriguez.apps@gmail.com.',
          ],
        },
      ],
    },
  },
}
