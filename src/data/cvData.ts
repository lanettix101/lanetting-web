export type CvText = { es: string; en: string };
export type CvTextList = { es: string[]; en: string[] };

export type CvContactId = 'phone' | 'email' | 'linkedin' | 'github' | 'telegram' | 'location';

export interface CvContact {
  id: CvContactId;
  value: string;
  href?: string;
}

export interface CvRole {
  title: CvText;
  period: CvText;
  location: CvText;
  bullets?: CvTextList;
}

export interface CvExperience {
  company: CvText;
  roles: CvRole[];
}

export interface CvEducation {
  degree: CvText;
  period: string;
}

export interface CvTechStackGroup {
  label: CvText;
  items: string[];
}

export interface CvLabels {
  profile: CvText;
  experience: CvText;
  education: CvText;
  skills: CvText;
  languages: CvText;
  certifications: CvText;
  techStack: CvText;
  downloadPdf: CvText;
}

export interface CvData {
  name: string;
  headline: CvText;
  photo: string;
  contacts: CvContact[];
  profile: CvText;
  skills: CvTextList;
  languages: CvTextList;
  certifications: CvTextList;
  education: CvEducation[];
  experience: CvExperience[];
  techStack: CvTechStackGroup[];
  labels: CvLabels;
}

export const cvData: CvData = {
  name: 'Eng. Luis Antonio Lanetti',
  headline: {
    es: 'Ingeniero de Software Fullstack e Integrador Tecnológico',
    en: 'Fullstack Software Engineer & Tech Integrator',
  },
  photo: 'thumbnail.webp',
  contacts: [
    { id: 'phone', value: '+58 416-5455670', href: 'https://wa.me/584165455670' },
    { id: 'phone', value: '+57 310 303 2400', href: 'https://wa.me/573103032400' },
    { id: 'email', value: 'contacto@lanetting.site', href: 'mailto:contacto@lanetting.site' },
    {
      id: 'github',
      value: 'Lanettix101',
      href: 'https://github.com/lanettix101',
    },
    {
      id: 'linkedin',
      value: 'Luis Lanetti',
      href: 'https://www.linkedin.com/in/antonio-lanetti',
    },
    {
      id: 'telegram',
      value: '@Luiggilr',
      href: 'https://t.me/luiggilr',
    },
    { id: 'location', value: 'Valencia, Venezuela' },
  ],
  profile: {
    es: 'El desarrollo de nuevas tecnologías y el deseo de ser parte del avance del mundo siempre ha sido mi norte. Soy una persona con visión e imaginación que no se detiene hasta alcanzar los resultados y, por muy satisfactorios que sean, sigo trabajando para mejorarlos. Me relaciono fácilmente con las personas y siempre tengo interés en adquirir nuevos conocimientos. Desde joven he trabajado con ensamblajes electrónicos e informáticos como pasatiempo, y nunca he dejado de considerarlo divertido y de disfrutar mi trabajo.',
    en: 'The development of new technologies and the desire to be part of the world’s progress has always been my north star. I am a person with vision and imagination who does not stop until results are achieved and, however satisfactory they may be, keeps working to improve them. I relate easily to people and I am always interested in acquiring new knowledge. Since I was young I have worked with electronic and computer assemblies as a hobby, and I have never stopped considering it fun and enjoying my work.',
  },
  skills: {
    es: [
      'Gestión de Contenidos',
      'Producción Digital',
      'Marketing Digital y SEO',
      'Desarrollo de Soluciones (Android, Web, Serverless)',
      'Administración Web (DN, Hosting, CPanel, WordPress)',
      'Gestión de Servidores (Linux, Windows)',
      'Desarrollo de Infraestructura (SaaS, PaaS, IaaS)',
      'Consultoría Tecnológica',
      'Diseño Web (WordPress, Shopify, Landing Pages, UI/UX)',
      'Automatización de Procesos (Scripting, Python, IA)',
    ],
    en: [
      'Content Management',
      'Digital Production',
      'Digital Marketing & SEO',
      'Solutions Development (Android, Web, Serverless)',
      'Web Administration (Domain, Hosting, CPanel, WordPress)',
      'Server Management (Linux, Windows)',
      'Infrastructure Development (SaaS, PaaS, IaaS)',
      'Technological Consulting',
      'Web Design (WordPress, Shopify, Landing Pages, UI/UX)',
      'Process Automation (Scripting, Python, AI)',
    ],
  },
  languages: {
    es: ['Español (Nativo)', 'Inglés'],
    en: ['Spanish (Native)', 'English'],
  },
  certifications: {
    es: [
      'HTML5, CSS & JS - Fundamentos del Desarrollo Web',
      'Google Tech for Everyone',
      'Cisco CCNA',
    ],
    en: [
      'HTML5, CSS & JS - Web Development Fundamentals',
      'Google Tech for Everyone',
      'Cisco CCNA',
    ],
  },
  education: [
    {
      degree: {
        es: 'Ingeniería Electrónica, Mecatrónica, Robótica y Automatización',
        en: 'Electronic Engineering, Mechatronics, Robotics and Automation',
      },
      period: '2012 - 2017',
    },
  ],
  experience: [
    {
      company: { es: 'Independiente', en: 'Independent' },
      roles: [
        {
          title: {
            es: 'Consultor Freelance en Tecnología de la Información',
            en: 'Freelance Information Technology Consultant',
          },
          period: { es: 'Ene 2023 - Presente', en: 'Jan 2023 - Present' },
          location: { es: 'Venezuela', en: 'Venezuela' },
          bullets: {
            es: [
              'Consultor de desarrollo e implementación de soluciones tecnológicas a la medida para pymes y proyectos privados.',
            ],
            en: [
              'Consultant for the development and implementation of tailor-made technology solutions for SMEs and private projects.',
            ],
          },
        },
      ],
    },
    {
      company: { es: 'En El Ruedo', en: 'En El Ruedo' },
      roles: [
        {
          title: {
            es: 'Jefe de Contenidos Digitales (Estratega Externo)',
            en: 'Head of Digital Content (External Strategist)',
          },
          period: { es: 'Ene 2026 - Ago 2026', en: 'Jan 2026 - Aug 2026' },
          location: { es: 'Rionegro', en: 'Rionegro' },
          bullets: {
            es: [
              'Orquestación y dirección de redacción de contenido periodístico e informativo con alto valor SEO para la plataforma web y redes sociales. Creación de piezas audiovisuales y coordinación de equipos de trabajo.',
            ],
            en: [
              'Orchestration and direction of journalistic and informative content writing with high SEO value for the web platform and social media. Creation of audiovisual pieces and coordination of work teams.',
            ],
          },
        },
        {
          title: { es: 'Administrador del Sistema', en: 'System Administrator' },
          period: { es: 'Ago 2025 - Ago 2026', en: 'Aug 2025 - Aug 2026' },
          location: { es: 'Rionegro', en: 'Rionegro' },
          bullets: {
            es: [
              'Administrador principal del sitio web y servicios asociados, desarrollador de soluciones a la medida y encargado de optimización SEO de contenido.',
            ],
            en: [
              'Lead administrator of the website and associated services, developer of tailor-made solutions and responsible for content SEO optimization.',
            ],
          },
        },
      ],
    },
    {
      company: { es: 'Asesores y Consultores ELAC', en: 'Asesores y Consultores ELAC' },
      roles: [
        {
          title: { es: 'Consultor Técnico Principal', en: 'Lead Technical Consultant' },
          period: { es: 'Ene 2022 - Dic 2023', en: 'Jan 2022 - Dec 2023' },
          location: { es: 'Venezuela', en: 'Venezuela' },
          bullets: {
            es: ['Consultor de tecnología de la información y métodos aplicados.'],
            en: ['Information technology and applied methods consultant.'],
          },
        },
      ],
    },
    {
      company: {
        es: 'IUTA - Instituto Univ. de Tecnología de Administración Industrial',
        en: 'IUTA - University Institute of Technology for Industrial Administration',
      },
      roles: [
        {
          title: {
            es: 'Gerente de Sistemas de Tecnología de la Información',
            en: 'Information Technology Systems Manager',
          },
          period: { es: 'Jun 2022 - Feb 2023', en: 'Jun 2022 - Feb 2023' },
          location: {
            es: 'Valencia, Carabobo, Venezuela',
            en: 'Valencia, Carabobo, Venezuela',
          },
        },
        {
          title: { es: 'Instructor de Tecnología', en: 'Technology Instructor' },
          period: { es: 'May 2022 - Feb 2023', en: 'May 2022 - Feb 2023' },
          location: {
            es: 'Valencia, Carabobo, Venezuela',
            en: 'Valencia, Carabobo, Venezuela',
          },
        },
      ],
    },
    {
      company: {
        es: 'Instituto Nacional de Estadística de Venezuela',
        en: 'National Institute of Statistics of Venezuela',
      },
      roles: [
        {
          title: { es: 'Coordinador Regional', en: 'Regional Coordinator' },
          period: { es: 'Feb 2020 - Jul 2020', en: 'Feb 2020 - Jul 2020' },
          location: { es: 'San José de Guanipa', en: 'San José de Guanipa' },
          bullets: {
            es: [
              'Gestión de la carga de trabajo del personal, análisis de mapas y terreno.',
              'Procesamiento de actualización de datos, coordinación de equipos y preparación de hardware.',
              'Monitoreo, levantamiento y documentación de procesos. Enlace con oficinas centrales.',
              'Transmisión de datos censales, análisis de resultados y mejoras procedimentales.',
            ],
            en: [
              'Staff workload management, map and terrain analysis.',
              'Data update processing, team coordination and hardware preparation.',
              'Process monitoring, survey and documentation. Liaison with central offices.',
              'Census data transmission, results analysis and procedural improvements.',
            ],
          },
        },
        {
          title: { es: 'Especialista en Transmisión', en: 'Transmission Specialist' },
          period: { es: 'Ene 2020 - Ene 2020', en: 'Jan 2020 - Jan 2020' },
          location: { es: 'San José de Guanipa', en: 'San José de Guanipa' },
          bullets: {
            es: [
              'Supervisión del funcionamiento de equipos de geolocalización y validación de recepción de datos.',
              'Soporte técnico de campo a equipos de empadronamiento.',
            ],
            en: [
              'Supervision of geolocation equipment operation and validation of data reception.',
              'Field technical support for census enumeration teams.',
            ],
          },
        },
      ],
    },
    {
      company: {
        es: 'Empresa de Tecnología Avanzada Orionis C.A.',
        en: 'Orionis C.A. — Advanced Technology Company',
      },
      roles: [
        {
          title: { es: 'Administrador de Sistemas TI', en: 'IT Systems Administrator' },
          period: { es: 'Ago 2017 - Ene 2020', en: 'Aug 2017 - Jan 2020' },
          location: { es: 'Caracas, Venezuela', en: 'Caracas, Venezuela' },
          bullets: {
            es: [
              'Desarrollo en NOC & TI, soporte Helpdesk, seguridad y gestión de hardware.',
              'Desarrollo de sistemas de servidores y administración de redes.',
              'Desarrollo de plataformas tecnológicas de trabajo y administración iSeries/AS400.',
            ],
            en: [
              'Development in NOC & IT, Helpdesk support, security and hardware management.',
              'Development of server systems and network administration.',
              'Development of technological work platforms and iSeries/AS400 administration.',
            ],
          },
        },
        {
          title: { es: 'Pasante de Ingeniería', en: 'Engineering Intern' },
          period: { es: 'Jun 2017 - Ago 2017', en: 'Jun 2017 - Aug 2017' },
          location: { es: 'Caracas, Venezuela', en: 'Caracas, Venezuela' },
        },
      ],
    },
    {
      company: { es: 'Promotora PBX', en: 'Promotora PBX' },
      roles: [
        {
          title: { es: 'Jefe de Soporte y Servicios', en: 'Head of Support and Services' },
          period: { es: 'Mar 2018 - Dic 2019', en: 'Mar 2018 - Dec 2019' },
          location: { es: 'Área de Caracas, Venezuela', en: 'Caracas Area, Venezuela' },
          bullets: {
            es: [
              'Especialista de soporte técnico, administración de redes, hosting, dominios y servicios.',
              'Coordinación de atención al cliente y préstamo de soporte personal.',
            ],
            en: [
              'Technical support specialist, network, hosting, domain and service administration.',
              'Customer service coordination and personal support provision.',
            ],
          },
        },
        {
          title: { es: 'Promotor de Ventas / Servicios', en: 'Sales / Services Promoter' },
          period: { es: 'Dic 2017 - Mar 2018', en: 'Dec 2017 - Mar 2018' },
          location: { es: 'Venezuela', en: 'Venezuela' },
        },
      ],
    },
    {
      company: { es: 'Creaciones Love Bubbles', en: 'Creaciones Love Bubbles' },
      roles: [
        {
          title: { es: 'Community Manager', en: 'Community Manager' },
          period: { es: 'Oct 2014 - Nov 2016', en: 'Oct 2014 - Nov 2016' },
          location: {
            es: 'San José de Guanipa, Anzoátegui, Venezuela',
            en: 'San José de Guanipa, Anzoátegui, Venezuela',
          },
        },
      ],
    },
  ],
  techStack: [
    {
      label: { es: 'Frontend', en: 'Frontend' },
      items: [
        'HTML',
        'CSS custom properties',
        'Container queries',
        'React',
        'React Native',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'SVG',
        'html2canvas',
        'jsPDF',
        'Chart.js',
        'react-chartjs-2',
        'react-confetti',
        'react-day-picker',
        'Leaflet',
        'Turf.js',
        'proj4',
        'Flutter',
        'Dart',
        'Kotlin',
        '.NET',
        'oxlint',
      ],
    },
    {
      label: { es: 'Backend y Automatización', en: 'Backend & Automation' },
      items: [
        'Python',
        'FastAPI',
        'requests',
        'httpx',
        'BeautifulSoup4',
        'Scrapy',
        'Playwright',
        'PyInstaller',
        'python-telegram-bot',
        'python-dotenv',
        'APScheduler',
        'instaloader',
        'yt-dlp',
        'Pillow',
        'imageio-ffmpeg',
        'pytest',
        'jose',
        'Bash Scripting',
        'Webhooks',
        'API Gateway',
        'Google Calendar FreeBusy API',
        'Telegram Bot API',
      ],
    },
    {
      label: { es: 'IA y Datos', en: 'AI & Data' },
      items: [
        'Computer Vision',
        'Instance Segmentation',
        'LangGraph',
        'GPT-4',
        'Claude',
        'Llama',
        'FAISS',
        'Pinecone',
        'Google Gemini API',
        'Redis',
        'PostgreSQL',
      ],
    },
    {
      label: { es: 'CMS y WordPress', en: 'CMS & WordPress' },
      items: [
        'WordPress',
        'WordPress REST API',
        'WordPress Security',
        'PHP Security Hardening',
        'WP-CLI',
        'ClamAV',
      ],
    },
    {
      label: { es: 'Infraestructura y DevOps', en: 'Infrastructure & DevOps' },
      items: [
        'Docker',
        'Nginx',
        'LiteSpeed',
        'Ubuntu Server',
        'Debian',
        'Linux',
        'rsync',
        'fail2ban',
        'Hetzner',
        'AWS',
        'Vercel',
        'Cloudflare Pages',
        'Cloudflare Pages Functions',
        'Cloudflare DNS',
        'Cloudflare Redirect Rules',
        'Cloudflare APO',
        'Cloudflare WAF',
        'GitHub Pages',
        'GitHub Actions',
      ],
    },
    {
      label: { es: 'SEO y Analítica', en: 'SEO & Analytics' },
      items: [
        'SEO',
        'Google Tag Manager',
        'Google Analytics 4 (GA4)',
        'Google Search Console',
        'Schema.org',
        'Semrush',
        'Ahrefs',
        'Screaming Frog',
        'PageSpeed Insights',
        'WebPageTest',
        'Log File Analysis',
        'Cloudflare Web Analytics',
        'Vercel Analytics',
      ],
    },
  ],
  labels: {
    profile: { es: 'Perfil Profesional', en: 'Professional Profile' },
    experience: { es: 'Experiencia', en: 'Experience' },
    education: { es: 'Educación', en: 'Education' },
    skills: { es: 'Habilidades', en: 'Skills' },
    languages: { es: 'Idiomas', en: 'Languages' },
    certifications: { es: 'Certificaciones', en: 'Certifications' },
    techStack: { es: 'Stack Tecnológico', en: 'Tech Stack' },
    downloadPdf: { es: 'Descargar PDF', en: 'Download PDF' },
  },
};
