export type Bilingual = { es: string; en: string };
export type BilingualList = { es: string[]; en: string[] };

export type WorkflowNodeKind = 'terminal' | 'step' | 'decision';

export interface WorkflowNode {
  id: string;
  kind: WorkflowNodeKind;
  label: Bilingual;
  detail?: Bilingual;
  col: number;
  row: number;
}

export interface WorkflowEdge {
  from: string;
  to: string;
  label?: Bilingual;
  tone?: 'neutral' | 'positive' | 'muted';
  dashed?: boolean;
  route?: 'auto' | 'bottom';
}

export interface WorkflowSpec {
  title: Bilingual;
  caption?: Bilingual;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface Project {
  slug: string;
  title: Bilingual;
  category: Bilingual;
  summary: Bilingual;
  challenge: Bilingual;
  solution: Bilingual;
  benefits: BilingualList;
  stack: Bilingual;
  img: string;
  imgWidth: number;
  imgHeight?: number;
  imgMobile?: string;
  imgMobileWidth?: number;
  githubUrl?: string;
  demoUrl?: string;
  contactCta?: 'hire' | 'license';
  relatedServices: number[];
  workflow?: WorkflowSpec;
  workflows?: WorkflowSpec[];
  featured?: boolean;
  order: number;
}

export const portfolioData: Project[] = [
  { //landing-con-k
    slug: 'landing-con-k',
    title: {
      es: 'Verónika con K - Landing page',
      en: 'Verónika con K - Landing page',
    },
    category: {
      es: 'Diseño web responsive',
      en: 'Responsive Web Design',
    },
    summary: {
      es: 'Landing profesional con nueve secciones, tema claro/oscuro y un sistema de escala proporcional que mantiene la composición intacta desde 1024px hasta 4K.',
      en: 'Professional landing page, with nine sections, light/dark theming and a proportional scaling system that keeps the composition intact from 1024px up to 4K.',
    },
    challenge: {
      es: 'Los bloques del hero se desplazaban y se veían distinto entre navegadores en escritorio, y el resto de la página no escalaba junto con la imagen: los iconos SVG quedaban clavados por sus atributos width/height en píxeles, los logos de marketplaces tenían tamaños intrínsecos distintos y el iframe de Instagram traía medidas propias de un tercero.',
      en: 'The hero blocks shifted and rendered differently across desktop browsers, and the rest of the page did not scale with the image: SVG icons stayed frozen by their pixel width/height attributes, marketplace logos had different intrinsic sizes, and the Instagram iframe carried a third party fixed measurement.',
    },
    solution: {
      es: 'Unidad universal de escala con declaración doble vw/cqw que cae automáticamente en navegadores sin container queries, más escalado de página completa vía root font-size calc(100vw/64) con rem en todas las secciones. Los tamaños fijos de los SVG se sobrescribieron con CSS en lugar de editar el TSX, y el CSS siempre se Cargó antes que el JS para eliminar el FOUC.',
      en: 'A universal scale unit with a double vw/cqw declaration that falls back automatically in browsers without container queries, plus full-page scaling via a calc(100vw/64) root font-size with rem across every section. The frozen SVG sizes were overridden with CSS instead of editing the TSX, and CSS was always loaded before JS to remove the FOUC.',
    },
    benefits: {
      es: [
        'First paint de 332ms a 60ms al reordenar el CSS por delante del script.',
        'Composición estable en 1024, 1366, 1440 y 1920, con escala lineal verificada.',
        'La versión móvil queda pixel-idéntica a la original, aislada tras html { font-size: 16px }.',
        'Temas claro y oscuro, animaciones y prefers-reduced-motion respetados.',
        'JSON-LD ProfessionalService, canonical y sitemap en el despliegue.',
      ],
      en: [
        'First paint from 332ms down to 60ms by reordering CSS ahead of the script.',
        'Stable composition at 1024, 1366, 1440 and 1920, with verified linear scaling.',
        'The mobile version stays pixel-identical, isolated behind html { font-size: 16px }.',
        'Light and dark themes, animations and prefers-reduced-motion respected.',
        'ProfessionalService JSON-LD, canonical and sitemap on the deployment.',
      ],
    },
    stack: {
      es: 'React 19 · TypeScript 6 · Vite 8 · oxlint · CSS custom properties · Container queries · Vercel Analytics',
      en: 'React 19 · TypeScript 6 · Vite 8 · oxlint · CSS custom properties · Container queries · Vercel Analytics',
    },
    img: 'portfolio/landing-con-k-cover.webp',
    imgWidth: 3072,
    imgMobile: 'portfolio/landing-con-k-cover_mobile.webp',
    imgMobileWidth: 1439,
    demoUrl: 'https://veronikaconk.me/',
    contactCta: 'hire',
    relatedServices: [],
    featured: true,
    order: 2,
  },
  { //instagram-telegram-bot
    slug: 'instagram-telegram-bot',
    title: {
      es: 'Instagram → Telegram Monitor Bot',
      en: 'Instagram → Telegram Monitor Bot',
    },
    category: {
      es: 'Automatización & IA',
      en: 'Automation & AI',
    },
    summary: {
      es: 'Bot de Telegram que monitorea perfiles de Instagram y avisa en el momento de cada publicación nueva, descargando los vídeos directamente en el chat.',
      en: 'Telegram bot that monitors Instagram profiles and alerts the moment a new post appears, downloading videos straight into the chat.',
    },
    challenge: {
      es: 'Consultar un perfil de forma continua dispara los límites de la API: los HTTP 401 y 429 terminaban dejando la cuenta de sesión bloqueada. Además, el usuario debía decidir desde el chat si quería recibir solo vídeos o también fotos.',
      en: 'Polling a profile continuously hits API limits: HTTP 401 and 429 responses kept leaving the session account blocked. The user also needed to decide from the chat whether to receive videos only or photos as well.',
    },
    solution: {
      es: 'Rotación de cuentas de sesión de Instagram, de cabeceras User-Agent y retardos aleatorizados entre peticiones, con cambio automático de cuenta cuando la API responde con límite de tasa. El monitoreo reparte 3 verificaciones del perfil principal por cada 1 de los secundarios y ofrece dos modos configurables con inline keyboard.',
      en: 'Rotation of Instagram session accounts, of User-Agent headers and of randomized delays between requests, switching account automatically whenever the API answers with a rate limit. Polling splits 3 checks of the main profile for every 1 of the secondary ones, and offers two modes configurable through an inline keyboard.',
    },
    benefits: {
      es: [
        'La rotación de sesiones evita el bloqueo por límites de tasa.',
        'Alerta en el momento exacto de la publicación, sin revisar manualmente.',
        'Los vídeos llegan como archivo al chat, sin que nadie tenga que abrir un enlace.',
        'El modo se cambia desde el propio Telegram, sin tocar el servidor.',
        'Arranque automático: si el usuario no elige modo en 30 minutos, arranca en solo vídeos.',
      ],
      en: [
        'Session rotation prevents rate-limit lockouts.',
        'Alerts at the exact moment of the post, with nothing to check by hand.',
        'Videos arrive as a file in the chat, with no link to open.',
        'The mode is switched from Telegram itself, without touching the server.',
        'Autostart: if the user does not pick a mode within 30 minutes, it starts on video only.',
      ],
    },
    stack: {
      es: 'Python 3.12 · python-telegram-bot 22.5 · instaloader 4.15 · httpx · requests · python-dotenv',
      en: 'Python 3.12 · python-telegram-bot 22.5 · instaloader 4.15 · httpx · requests · python-dotenv',
    },
    img: 'portfolio/instagram-telegram-bot-cover.webp',
    imgWidth: 3072,
    imgMobile: 'portfolio/instagram-telegram-bot-cover_mobile.webp',
    imgMobileWidth: 1439,
    githubUrl: 'https://github.com/lanettix101/instagram-telegram-bot',
    relatedServices: [],
    featured: false,
    order: 8,
    workflow: {
      title: {
        es: 'Flujo de monitoreo y entrega',
        en: 'Monitoring and delivery flow',
      },
      caption: {
        es: 'El estado del último post se conserva en runtime y los archivos temporales se descartan tras el envío.',
        en: 'The last post state is kept at runtime and temporary files are discarded after delivery.',
      },
      nodes: [
        {
          id: 'mode',
          kind: 'terminal',
          col: 1,
          row: 1,
          label: { es: 'Modo (VIDEO / ALL)', en: 'Mode (VIDEO / ALL)' },
        },
        {
          id: 'poll',
          kind: 'step',
          col: 1,
          row: 2,
          label: { es: 'Escaneo rotativo 3:1', en: 'Rotating 3:1 scan' },
          detail: {
            es: 'Instaloader · sesiones rotativas · User-Agent · delays',
            en: 'Instaloader · rotating sessions · User-Agent · delays',
          },
        },
        {
          id: 'isVideo',
          kind: 'decision',
          col: 1,
          row: 3,
          label: { es: '¿Es vídeo?', en: 'Is it a video?' },
        },
        {
          id: 'link',
          kind: 'terminal',
          col: 2,
          row: 2,
          label: { es: 'Envía el enlace del post', en: 'Sends the post link' },
        },
        {
          id: 'download',
          kind: 'terminal',
          col: 2,
          row: 3,
          label: { es: 'Descarga y envía el archivo', en: 'Downloads and sends the file' },
        },
      ],
      edges: [
        { from: 'mode', to: 'poll' },
        { from: 'poll', to: 'isVideo' },
        { from: 'isVideo', to: 'link', label: { es: 'no · foto', en: 'no · photo' }, tone: 'muted' },
        { from: 'isVideo', to: 'download', label: { es: 'sí · vídeo', en: 'yes · video' }, tone: 'positive' },
      ],
    },
  },
  { //basic-web-scraper
    slug: 'smart-leads-generator',
    title: {
      es: 'Buscador de leads inteligente',
      en: 'Intelligent lead finder',
    },
    category: {
      es: 'Automatización & IA',
      en: 'Automation & AI',
    },
    summary: {
      es: 'Herramienta de escritorio que descubre empresas, extrae y valida sus datos de contacto públicos (email y teléfono) y los consolida en una base de datos interna, con una interfaz de curación humana organizada por estados.',
      en: 'Desktop tool that discovers companies, extracts and validates their public contact data (email and phone) and consolidates it into a local database, with a human curation interface organized by status.',
    },
    challenge: {
      es: 'Armar un directorio verificado de empresas a partir de su presencia web es un trabajo de días: visitar cada sitio, copiar mail y teléfono a mano, descartar duplicados y decidir cuáles registros sirven, todo con criterios que se desalinean cuando lo hace más de una persona.',
      en: 'Building a verified company directory from their web presence is days of work: visiting each site, copying email and phone by hand, discarding duplicates and deciding which records are usable — all with criteria that drift when more than one person does it.',
    },
    solution: {
      es: 'Un pipeline que descubre empresas por búsqueda en línea y directorios, visita cada web (HTTP primero, Chromium headless cuando la página es una SPA), extrae y normaliza email y teléfono, y aplica reglas de validación totalmente configurables. Lo que pasa las reglas llega a una interfaz local con pestañas por estado (pendientes, válidos, interés, descartados) donde una persona decide qué entra dentro del alcance. El padrón se consolida en una hoja de cálculo local y se puede exportar en CSV o PDF; las busquedas masivas se ejecutan por lotes y se reanudan si se cortan.',
      en: 'A pipeline that discovers companies through online search and directories, visits each website (HTTP first, headless Chromium when the page is an SPA), extracts and normalizes email and phone, and applies configurable validation rules without touching code. What passes the rules lands in a local interface with tabs by status — pending, valid, interest, discarded — where a person decides what enters the database. The registry consolidates into a spreadsheet and exports to CSV or PDF; long runs execute in shards and resume if interrupted.',
    },
    benefits: {
      es: [
        'Descubre y verifica contactos en masa sin abrir un navegador a mano.',
        'Email y teléfono llegan normalizados y validados, no crudos del sitio web.',
        'Las reglas de validación y el alcance se configuran sin tocar código.',
        'La curación es humana: pestañas por estado y decisiones que sobreviven a reejecuciones.',
        'La base de datos se consolida sola y se puede exportar a CSV o PDF.',
        'Busquedas masivas por lotes, reanudables, respetando robots.txt y los límites de cada sitio.',
        'Empaquetada como aplicación de escritorio para Linux, Windows y macOS.',
      ],
      en: [
        'Discovers and verifies contacts in bulk with no browser opened by hand.',
        'Email and phone arrive normalized and validated, not raw from the website.',
        'Validation rules and scope are configured without touching code.',
        'Curation stays human: tabs per status and decisions that survive re-runs.',
        'The database consolidates itself and can be exported to CSV or PDF.',
        'Long runs execute in shards, resumable, respecting robots.txt and each site limits.',
        'Packaged as a desktop application for Linux, Windows and macOS.',
      ],
    },
    stack: {
      es: 'Python · requests · BeautifulSoup4 · Playwright · PyInstaller',
      en: 'Python · requests · BeautifulSoup4 · Playwright · PyInstaller',
    },
    img: 'portfolio/basic-web-scraper-cover.webp',
    imgWidth: 987,
    imgMobile: 'portfolio/basic-web-scraper-cover_mobile.webp',
    imgMobileWidth: 480,
    contactCta: 'license',
    relatedServices: [],
    featured: true,
    order: 1,
    workflow: {
      title: {
        es: 'Automatiza tu busqueda de leads',
        en: 'Automate your lead search',
      },
      caption: {
        es: 'El pipeline propone y organiza; la decisión de qué entra en el alcance es del usuario.',
        en: 'The pipeline proposes and organizes; what enters the scope is decided by the user.',
      },
      nodes: [
        {
          id: 'sources',
          kind: 'terminal',
          col: 1,
          row: 1,
          label: { es: 'Búsqueda o directorio', en: 'Search or directory' },
          detail: { es: 'la fuente decide quien opera', en: 'the operator picks the source' },
        },
        {
          id: 'visit',
          kind: 'step',
          col: 1,
          row: 2,
          label: { es: 'Visita cada web', en: 'Visits each site' },
          detail: { es: 'HTTP · Chromium headless si hace falta', en: 'HTTP · headless Chromium when needed' },
        },
        {
          id: 'extract',
          kind: 'step',
          col: 1,
          row: 3,
          label: { es: 'Email y teléfono', en: 'Email and phone' },
          detail: { es: 'extracción y normalización', en: 'extraction and normalization' },
        },
        {
          id: 'rules',
          kind: 'decision',
          col: 1,
          row: 4,
          label: { es: '¿Pasa las reglas?', en: 'Passes the rules?' },
        },
        {
          id: 'curate',
          kind: 'step',
          col: 2,
          row: 3,
          label: { es: 'Curación por estados', en: 'Curation by status' },
          detail: { es: 'pendientes · válidos · interés · descartados', en: 'pending · valid · interest · discarded' },
        },
        {
          id: 'export',
          kind: 'terminal',
          col: 2,
          row: 4,
          label: { es: 'Hoja de cálculo', en: 'Spreadsheet' },
          detail: { es: 'consolidado · CSV · PDF', en: 'consolidated sheet · CSV · PDF' },
        },
      ],
      edges: [
        { from: 'sources', to: 'visit' },
        { from: 'visit', to: 'extract' },
        { from: 'extract', to: 'rules' },
        { from: 'rules', to: 'curate', label: { es: 'sí', en: 'yes' }, tone: 'positive' },
        { from: 'curate', to: 'export' },
      ],
    },
  },
  { //catastro-app
    slug: 'catastro-app',
    title: {
      es: 'CatastroApp: Asistente de planos topográficos',
      en: 'CatastroApp: Topographic Plan Assistant',
    },
    category: {
      es: 'App web & móvil',
      en: 'Web & Mobile App',
    },
    summary: {
      es: 'Aplicación SIG web que convierte coordenadas UTM a WGS84, calcula linderos con rumbo y distancia, métricas de polígono y geocodificación de calles, y exporta el informe completo en PDF.',
      en: 'Web GIS application that converts UTM coordinates to WGS84, computes boundary segments with bearing and distance, polygon metrics and street geocoding, and exports the full report as a PDF.',
    },
    challenge: {
      es: 'Un levantamiento topográfico se levanta en UTM, pero el trabajo termina en una descripción de linderos, un cálculo de área y un informe que hoy se arma a mano: convertir coordenadas una por una, redactar cada tramo con su rumbo y distancia y pegar todo en un documento es lento y se presta a errores de transcripción.',
      en: 'A survey is captured in UTM, but the work ends in a boundary description, an area calculation and a report that is assembled by hand today: converting coordinates one by one, writing each segment with its bearing and distance, and pasting it all into a document is slow and invites transcription errors.',
    },
    solution: {
      es: 'Una app web donde se pegan las coordenadas UTM de los vértices (con el orden este/norte detectado automáticamente) se convierten a WGS84, y la herramienta devuelve los linderos tramo a tramo con rumbo, distancia y denominación cardinal lista para la redacción legal, más área, perímetro y centroide del polígono. Todo se visualiza sobre un mapa interactivo con capas satelitales y nombre de calles por geocodificación inversa, y se exporta como informe PDF.',
      en: 'A web app where you paste the UTM coordinates of each vertex — with east/north order auto-detected — convert them to WGS84, and the tool returns the boundaries segment by segment with bearing, distance and cardinal naming ready for legal drafting, plus area, perimeter and centroid of the polygon. Everything renders on an interactive map with satellite layers and street names from reverse geocoding, and exports as a PDF report.',
    },
    benefits: {
      es: [
        'Las coordenadas UTM se convierten a WGS84 en lote, sin cálculos manuales.',
        'Cada lindero sale con rumbo, distancia y denominación cardinal lista para redactar.',
        'Área, perímetro y centroide del polígono calculados sobre la geometría real.',
        'Mapa interactivo con capas satelitales y nombre de calles por geocodificación inversa.',
        'El informe completo (con vértices, linderos y mapa) se exporta en PDF.',
        'Detecta automáticamente el orden de las coordenadas pegadas (este/norte o norte/este).',
      ],
      en: [
        'UTM coordinates convert to WGS84 in batch, with no manual math.',
        'Every boundary segment comes out with bearing, distance and cardinal naming ready to draft.',
        'Area, perimeter and centroid computed over the real geometry.',
        'Interactive map with satellite layers and street names from reverse geocoding.',
        'The full report — vertices, boundaries and map — exports to PDF.',
        'Auto-detects the order of the pasted coordinates (east/north or north/east).',
      ],
    },
    stack: {
      es: 'React 19 · TypeScript · Vite · Turf.js · proj4 · Leaflet · jsPDF · Tailwind CSS',
      en: 'React 19 · TypeScript · Vite · Turf.js · proj4 · Leaflet · jsPDF · Tailwind CSS',
    },
    img: 'portfolio/catastro-app-cover.webp',
    imgWidth: 987,
    imgMobile: 'portfolio/catastro-app-cover_mobile.webp',
    imgMobileWidth: 480,
    demoUrl: 'https://catastro-app.vercel.app/',
    contactCta: 'license',
    relatedServices: [],
    featured: false,
    order: 7,
    workflow: {
      title: {
        es: 'Del levantamiento al informe',
        en: 'From survey to report',
      },
      caption: {
        es: 'De una lista de coordenadas UTM a un informe con linderos redactables, métricas y mapa, sin salir del navegador.',
        en: 'From a list of UTM coordinates to a report with draftable boundaries, metrics and a map, without leaving the browser.',
      },
      nodes: [
        {
          id: 'coords',
          kind: 'terminal',
          col: 1,
          row: 1,
          label: { es: 'Coordenadas UTM', en: 'UTM coordinates' },
          detail: { es: 'se pegan los vértices', en: 'paste the vertices' },
        },
        {
          id: 'convert',
          kind: 'step',
          col: 1,
          row: 2,
          label: { es: 'Conversión a WGS84', en: 'WGS84 conversion' },
          detail: { es: 'orden este/norte auto-detectado', en: 'east/north order auto-detected' },
        },
        {
          id: 'bounds',
          kind: 'step',
          col: 1,
          row: 3,
          label: { es: 'Linderos y métricas', en: 'Boundaries and metrics' },
          detail: { es: 'rumbo · distancia · área', en: 'bearing · distance · area' },
        },
        {
          id: 'map',
          kind: 'step',
          col: 2,
          row: 2,
          label: { es: 'Mapa y calles', en: 'Map and streets' },
          detail: { es: 'capas satelitales · geocodificación', en: 'satellite layers · geocoding' },
        },
        {
          id: 'pdf',
          kind: 'terminal',
          col: 2,
          row: 3,
          label: { es: 'Informe PDF', en: 'PDF report' },
          detail: { es: 'vértices · linderos · mapa', en: 'vertices · boundaries · map' },
        },
      ],
      edges: [
        { from: 'coords', to: 'convert' },
        { from: 'convert', to: 'bounds' },
        { from: 'convert', to: 'map' },
        { from: 'bounds', to: 'pdf' },
        { from: 'map', to: 'pdf' },
      ],
    },
  },
  { //traffic-analytics-simulator
    slug: 'traffic-analytics-simulator',
    title: {
      es: 'Simulador de analítica de tráfico',
      en: 'Traffic Analytics Simulator',
    },
    category: {
      es: 'Dashboard & datos',
      en: 'Dashboard & Data',
    },
    summary: {
      es: 'Generador de reportes analíticos de tráfico web realistas: desde valores parametrizables la herramienta produce un dashboard con gráficos, métricas y exportación a PDF.',
      en: 'Realistic web traffic analytics report generator: set the aggregate parameters and the tool produces a dashboard with charts, derived metrics and PDF export.',
    },
    challenge: {
      es: 'En una propuesta de seguimiento SEO hay que mostrar cómo se verá el informe antes de cerrar el contrato, sin exponer datos reales de otros clientes ni esperar semanas a que se acumule tráfico.',
      en: 'In an SEO follow-up proposal you have to show what the report will look like before signing, without exposing another client real data or waiting weeks for traffic to accumulate.',
    },
    solution: {
      es: 'Un generador que parte de los totales configurados y construye series diarias coherentes: desglose orgánico, pago y bots, tendencia por regresión lineal con ruido, e impresiones derivadas por heurística de sitio medio. Todo se puede aleatorizar a valores plausibles y el reporte se exporta con CSS de impresión, sección por sección.',
      en: 'A generator that starts from the configured totals and builds coherent daily series: organic, paid and bot breakdown, a linear-regression trend with noise, and derived impressions from a mid-sized-site heuristic. Everything can be randomized to plausible values, and the report exports with print CSS, section by section.',
    },
    benefits: {
      es: [
        'El cliente ve el informe real antes de contratar el seguimiento.',
        'Los datos simulados no exponen métricas de otros clientes.',
        'Las series tienen tendencia y ruido, no números planos.',
        'Las heurísticas derivadas dan proporciones creíbles de la industria.',
        'Aleatorizar genera una demo plausible en un solo clic.',
        'Exporta a PDF con paginación por sección y marca de agua de marca.',
      ],
      en: [
        'The client sees the real report before committing to tracking.',
        'Simulated data exposes no metrics from other clients.',
        'The series carry trend and noise, not flat numbers.',
        'Derived heuristics give believable industry proportions.',
        'Randomize produces a plausible demo in a single click.',
        'Exports to PDF with per-section pagination and brand header and footer.',
      ],
    },
    stack: {
      es: 'React 19 · TypeScript 5.8 · Vite 6 · Chart.js 4.5 · react-chartjs-2',
      en: 'React 19 · TypeScript 5.8 · Vite 6 · Chart.js 4.5 · react-chartjs-2',
    },
    img: 'portfolio/traffic-analytics-simulator-cover.webp',
    imgWidth: 3072,
    imgMobile: 'portfolio/traffic-analytics-simulator-cover_mobile.webp',
    imgMobileWidth: 1439,
    githubUrl: 'https://github.com/lanettix101/traffic-analytics-simulator',
    demoUrl: 'https://traffic-sim-pro.vercel.app/',
    contactCta: 'hire',
    relatedServices: [],
    featured: true,
    order: 4,
    workflow: {
      title: {
        es: 'Flujo de la simulación',
        en: 'Simulation flow',
      },
      caption: {
        es: 'Las heurísticas derivadas fijan las impresiones entre 10.5 y 14 veces el tráfico y las sesiones en el 70% del orgánico, como en un sitio medio.',
        en: 'Derived heuristics set impressions at 10.5 to 14 times traffic and sessions at 70% of organic, like a mid-sized site.',
      },
      nodes: [
        {
          id: 'params',
          kind: 'terminal',
          col: 1,
          row: 1,
          label: { es: 'Parámetros del informe', en: 'Report parameters' },
          detail: { es: 'tráfico · bots · países · dispositivos', en: 'traffic · bots · countries · devices' },
        },
        {
          id: 'gen',
          kind: 'step',
          col: 1,
          row: 2,
          label: { es: 'generateSimulationData()', en: 'generateSimulationData()' },
          detail: { es: 'serie diaria con tendencia y ruido', en: 'daily series with trend and noise' },
        },
        {
          id: 'derived',
          kind: 'step',
          col: 1,
          row: 3,
          label: { es: 'Métricas derivadas', en: 'Derived metrics' },
          detail: { es: 'impresiones · sesiones · CTR', en: 'impressions · sessions · CTR' },
        },
        {
          id: 'dash',
          kind: 'step',
          col: 2,
          row: 3,
          label: { es: 'Dashboard', en: 'Dashboard' },
          detail: { es: 'Chart.js y tablas', en: 'Chart.js and tables' },
        },
        {
          id: 'pdf',
          kind: 'terminal',
          col: 2,
          row: 4,
          label: { es: 'Exportar PDF', en: 'Export PDF' },
          detail: { es: '@media print · window.print()', en: '@media print · window.print()' },
        },
        {
          id: 'rand',
          kind: 'terminal',
          col: 2,
          row: 1,
          label: { es: 'Aleatorizar', en: 'Randomize' },
          detail: { es: 'valores plausibles', en: 'plausible values' },
        },
      ],
      edges: [
        { from: 'params', to: 'gen' },
        { from: 'gen', to: 'derived' },
        { from: 'derived', to: 'dash' },
        { from: 'dash', to: 'pdf' },
        { from: 'rand', to: 'gen', label: { es: 'aleatorizar', en: 'randomize' }, tone: 'muted' },
      ],
    },
  },
  { //wordpress-telegram-bridge
    slug: 'wordpress-telegram-bridge',
    title: {
      es: 'Bridge WordPress ↔ Telegram',
      en: 'WordPress ↔ Telegram Bridge',
    },
    category: {
      es: 'Automatización & IA',
      en: 'Automation & AI',
    },
    summary: {
      es: 'Bot de Telegram que administra un sitio WordPress por su REST API: publica, programa, edita, elimina y reporta contenido desde el chat mediante monitoreo en tiempo real.',
      en: 'Telegram bot that runs a WordPress site through its REST API: it publishes, schedules, edits, deletes and reports content from the chat, with automatic alerts for every new post.',
    },
    challenge: {
      es: 'La redacción publicaba desde el panel de WordPress, con un solo usuario y a veces desde el móvil: escribir HTML, cargar la imagen destacada, rellenar Yoast y elegir categoría y tags era un trámite largo y nada intuitivo desde un chat.',
      en: 'The newsroom published from the WordPress dashboard, with a single user and sometimes from a phone: writing HTML, uploading the featured image, filling Yoast and picking category and tags was a long chore and nothing intuitive from a chat.',
    },
    solution: {
      es: 'Un bot con flujos conversacionales que van pidiendo cada campo y luego los envían a la REST API de WordPress, con reintentos ante falsos 500. Un workjob cada 30 minutos consulta los últimos posts y avisa por el chat de lo nuevo, saltando la franja nocturna para no notificar. Las credenciales viven solo en variables de entorno.',
      en: 'A bot with conversational flows that ask for each field and then send them to the WordPress REST API, with retries against false 500s. A job every 30 minutes checks the latest posts and alerts the chat about what is new, skipping the night window so it does not notify. Credentials live only in environment variables.',
    },
    benefits: {
      es: [
        'Publicar desde el móvil sin abrir el panel de WordPress.',
        'El Yoast se rellena dentro del mismo flujo, sin campos sueltos.',
        'Carga masiva de medios con cola, deduplicación y renombrado.',
        'Cada publicación nueva genera aviso en el chat en minutos.',
        'El shortcode propio convierte medios en video o imagen al publicar.',
        'Ningún secreto en el repositorio: todo desde variables de entorno.',
      ],
      en: [
        'Publish from the phone without opening the WordPress dashboard.',
        'Yoast is filled inside the same flow, with no loose fields.',
        'Bulk media upload with a queue, deduplication and renaming.',
        'Every new post raises a chat alert within minutes.',
        'A custom shortcode turns media into video or image on publish.',
        'No secrets in the repository: everything from environment variables.',
      ],
    },
    stack: {
      es: 'Python 3.12 · python-telegram-bot 22.5 · WordPress REST API · httpx · APScheduler',
      en: 'Python 3.12 · python-telegram-bot 22.5 · WordPress REST API · httpx · APScheduler',
    },
    img: 'portfolio/wordpress-telegram-bridge-cover.webp',
    imgWidth: 3072,
    githubUrl: 'https://github.com/lanettix101/wordpress-telegram-bridge',
    contactCta: 'hire',
    relatedServices: [],
    featured: true,
    order: 9,
    workflow: {
      title: {
        es: 'Flujo editorial',
        en: 'Editorial flow',
      },
      caption: {
        es: 'El monitor corre por su cuenta cada 30 minutos y salta la franja nocturna de 01:00 a 07:30 para no notificar.',
        en: 'The monitor runs on its own every 30 minutes and skips the 01:00 to 07:30 night window so it does not notify.',
      },
      nodes: [
        {
          id: 'chat',
          kind: 'terminal',
          col: 1,
          row: 1,
          label: { es: 'Comando en Telegram', en: 'Telegram command' },
          detail: { es: '/publicar · /editar · /medios', en: '/publicar · /editar · /medios' },
        },
        {
          id: 'dialog',
          kind: 'step',
          col: 1,
          row: 2,
          label: { es: 'ConversationHandler', en: 'ConversationHandler' },
          detail: { es: 'título · HTML · Yoast · tags', en: 'title · HTML · Yoast · tags' },
        },
        {
          id: 'media',
          kind: 'decision',
          col: 1,
          row: 3,
          label: { es: 'Lleva imagen?', en: 'Has an image?' },
        },
        {
          id: 'post',
          kind: 'step',
          col: 1,
          row: 4,
          label: { es: 'Publica o programa', en: 'Publish or schedule' },
          detail: { es: 'posts · Yoast · categorías', en: 'posts · Yoast · categories' },
        },
        {
          id: 'watch',
          kind: 'terminal',
          col: 2,
          row: 1,
          label: { es: 'Monitor cada 30 min', en: 'Monitor every 30 min' },
          detail: { es: 'consulta los 10 últimos posts', en: 'reads the last 10 posts' },
        },
        {
          id: 'log',
          kind: 'step',
          col: 2,
          row: 2,
          label: { es: 'Registra en el log', en: 'Writes to the log' },
          detail: { es: 'sent_posts_log.json', en: 'sent_posts_log.json' },
        },
        {
          id: 'upload',
          kind: 'step',
          col: 2,
          row: 4,
          label: { es: 'Sube el medio', en: 'Uploads the media' },
          detail: { es: 'cola de 2 workers · dedup', en: '2-worker queue · dedup' },
        },
      ],
      edges: [
        { from: 'chat', to: 'dialog' },
        { from: 'dialog', to: 'media' },
        { from: 'media', to: 'post', label: { es: 'no · solo texto', en: 'no · text only' }, tone: 'muted' },
        { from: 'media', to: 'upload', label: { es: 'sí · imagen', en: 'yes · image' }, tone: 'positive' },
        { from: 'upload', to: 'post' },
        { from: 'watch', to: 'log' },
      ],
    },
  },
  { //creative-pricing-calculator
    slug: 'creative-pricing-calculator',
    title: {
      es: 'Calculadora de precios creativa',
      en: 'Creative Pricing Calculator',
    },
    category: {
      es: 'App web & móvil',
      en: 'Web & Mobile App',
    },
    summary: {
      es: 'Herramienta web y móvil que calcula el precio de venta de un arreglo floral a partir de materiales, mano de obra y margen, y exporta el presupuesto para enviar al cliente.',
      en: 'Web and mobile tool that calculates the selling price of a floral arrangement from materials, labor and margin, then exports the quote ready to send to the client.',
    },
    challenge: {
      es: 'Fijar el precio de un arreglo manual era pura conjetura: la cinta, el silicón y el número de pétalos se contaban a ojo y el margen se elegía a sensación, con el riesgo real de vender por debajo de coste.',
      en: 'Pricing a handmade arrangement was pure guesswork: ribbon, silicone and petal counts were tallied by eye and the margin was picked by feel, with a real risk of selling below cost.',
    },
    solution: {
      es: 'Un modelo de costos con precio unitario de cada insumo y parámetros por flor (centímetros de cinta por pétalo, pétalos por flor, silicón), más un desglose que suma servicios, mano de obra y profit sobre el subtotal. Toda la configuración se guarda en el dispositivo y el presupuesto se exporta como imagen PNG.',
      en: 'A cost model with a unit price per supply and per-flower parameters (centimeters of ribbon per petal, petals per flower, silicone), plus a breakdown adding services, labor and profit over the subtotal. The whole configuration is stored on the device and the quote is exported as a PNG image.',
    },
    benefits: {
      es: [
        'El precio de venta sale de los datos, no de la intuición.',
        'Los seis tipos de flor se modelan con sus propios parámetros.',
        'El desglose muestra cuánto va a materiales, servicios, mano de obra y profit.',
        'La configuración se conserva entre sesiones sin cuenta ni servidor.',
        'El presupuesto se exporta como imagen para mandar por WhatsApp.',
        'La misma lógica de negocio corre en web (React) y móvil (Flutter).',
      ],
      en: [
        'The selling price comes out of the data, not out of intuition.',
        'The six flower types are modeled with their own parameters.',
        'The breakdown shows how much goes to supplies, services, labor and profit.',
        'The configuration survives between sessions, with no account and no server.',
        'The quote is exported as an image to send over WhatsApp.',
        'The same business logic runs on web (React) and mobile (Flutter).',
      ],
    },
    stack: {
      es: 'React 19 · TypeScript · Vite · Tailwind CSS · html2canvas · Flutter 3.19 · Dart',
      en: 'React 19 · TypeScript · Vite · Tailwind CSS · html2canvas · Flutter 3.19 · Dart',
    },
    img: 'portfolio/creative-pricing-calculator-cover.webp',
    imgWidth: 3072,
    imgMobile: 'portfolio/creative-pricing-calculator-cover_mobile.webp',
    imgMobileWidth: 1439,
    githubUrl: 'https://github.com/lanettix101/creative-pricing-calculator',
    demoUrl: 'https://creative-pricing-calculator.vercel.app',
    contactCta: 'hire',
    relatedServices: [],
    featured: false,
    order: 11,
    workflow: {
      title: {
        es: 'Flujo del cálculo',
        en: 'Pricing flow',
      },
      caption: {
        es: 'El precio sugerido suma el costo de los materiales, un 15% de servicios, la mano de obra y un 50% de profit sobre el subtotal.',
        en: 'The suggested price adds the material cost, 15% for services, labor, and 50% profit over the subtotal.',
      },
      nodes: [
        {
          id: 'cfg',
          kind: 'terminal',
          col: 1,
          row: 1,
          label: { es: 'Carga ajustes', en: 'Load settings' },
          detail: { es: 'localStorage o valores por defecto', en: 'localStorage or defaults' },
        },
        {
          id: 'db',
          kind: 'step',
          col: 1,
          row: 2,
          label: { es: 'Precios y parámetros', en: 'Prices and parameters' },
          detail: { es: '8 insumos · 6 tipos de flor', en: '8 supplies · 6 flower types' },
        },
        {
          id: 'cost',
          kind: 'step',
          col: 1,
          row: 3,
          label: { es: 'Costo del arreglo', en: 'Arrangement cost' },
          detail: { es: 'cantidades y extras', en: 'quantities and extras' },
        },
        {
          id: 'price',
          kind: 'terminal',
          col: 2,
          row: 3,
          label: { es: 'Precio sugerido', en: 'Suggested price' },
          detail: { es: 'costo + servicios + MO + profit', en: 'cost + services + labor + profit' },
        },
        {
          id: 'png',
          kind: 'terminal',
          col: 2,
          row: 4,
          label: { es: 'Exporta PNG', en: 'Exports PNG' },
          detail: { es: 'presupuesto para enviar', en: 'quote ready to send' },
        },
      ],
      edges: [
        { from: 'cfg', to: 'db' },
        { from: 'db', to: 'cost' },
        { from: 'cost', to: 'price' },
        { from: 'price', to: 'png' },
      ],
    },
  },
  { //prize-wheel-promo
    slug: 'prize-wheel-promo',
    title: {
      es: 'Ruleta de sorteos para promociones',
      en: 'Prize Wheel Promo',
    },
    category: {
      es: 'Aplicación web interactiva',
      en: 'Interactive Web App',
    },
    summary: {
      es: 'Ruleta de la fortuna para sorteos y campañas promocionales, con premios/participantes ponderados, gestor de premios en vivo, logo configurable y anuncio del ganador.',
      en: 'Wheel of fortune for giveaways and promo campaigns, with weighted prizes, weight of participation, a live prize manager, a configurable center logo, and winner announcement.',
    },
    challenge: {
      es: 'Sortear a mano en un evento en vivo es lento y sesga el resultado: quien gira, quien reparte y quien anota. Y el operador, sin conocimientos técnicos, tenía que poder cambiar premios y marcas sin pedir ayuda.',
      en: 'Drawing by hand on a live event is slow and skews the result: the person spinning, the one handing out, and the one writing it down. And the operator, with no technical background, had to be able to change prizes and branding without asking for help.',
    },
    solution: {
      es: 'Una ruleta SVG donde el ángulo de cada sector es proporcional al peso del premio y la participación, de modo que el sorteo se resuelve con un muestreo ponderado y la probabilidad anunciada es la real. El panel de configuración permite agregar, editar, reordenar y ponderar premios en vivo, y el reloj del evento fija la zona horaria para dar credibilidad al sorteo.',
      en: 'An SVG wheel where each sector angle is proportional to the prize weight and the weight of participation, so the draw resolves through a weighted sample and the advertised probability is the real one. The configuration panel can add, edit, reorder and weight prizes live, and the event clock pins the time zone to give credibility to the draw.',
    },
    benefits: {
      es: [
        'El sorteo se resuelve solo y el resultado es auditable.',
        'Los pesos realmente alteran la probabilidad de cada premio.',
        'Premios y logotipo se reconfiguran en vivo, sin recompilar.',
        'El ganador se anuncia con modal y confeti en el momento.',
        'El reloj fija la zona horaria del evento para sortear a una hora exacta.',
        'Un solo archivo desplegable: se proyecta o se abre en el móvil.',
      ],
      en: [
        'The draw resolves on its own and the result is auditable.',
        'The weights genuinely change each prize probability.',
        'Prizes and logo are reconfigured live, with no rebuild.',
        'The winner is announced with a modal and confetti on the spot.',
        'The clock pins the event time zone to draw at an exact hour.',
        'A single deployable file: projected on a screen or opened on a phone.',
      ],
    },
    stack: {
      es: 'React 18 · TypeScript 5.5 · Vite 7 · SVG · react-confetti · Tailwind CSS',
      en: 'React 18 · TypeScript 5.5 · Vite 7 · SVG · react-confetti · Tailwind CSS',
    },
    img: 'portfolio/prize-wheel-promo-cover.webp',
    imgWidth: 3072,
    imgMobile: 'portfolio/prize-wheel-promo-cover_mobile.webp',
    imgMobileWidth: 1439,
    githubUrl: 'https://github.com/lanettix101/prize-wheel-promo',
    demoUrl: 'https://ruleta-tienda-wheat.vercel.app/',
    contactCta: 'hire',
    relatedServices: [],
    featured: false,
    order: 10,
    workflow: {
      title: {
        es: 'Flujo del sorteo',
        en: 'Spin flow',
      },
      caption: {
        es: 'El ángulo de cada sector es proporcional a su peso, así que el sorteo se resuelve con un muestreo ponderado y no con un azar uniforme.',
        en: 'Each sector angle is proportional to its weight, so the draw resolves through a weighted sample rather than a uniform one.',
      },
      nodes: [
        {
          id: 'prizes',
          kind: 'terminal',
          col: 1,
          row: 1,
          label: { es: 'Premios, pesos y logo', en: 'Prizes, weights and logo' },
          detail: { es: 'InputPanel · edición en vivo', en: 'InputPanel · live editing' },
        },
        {
          id: 'sectors',
          kind: 'step',
          col: 1,
          row: 2,
          label: { es: 'Sectores en SVG', en: 'SVG sectors' },
          detail: { es: 'ángulo proporcional al peso', en: 'angle proportional to weight' },
        },
        {
          id: 'sample',
          kind: 'step',
          col: 1,
          row: 3,
          label: { es: 'Muestreo ponderado', en: 'Weighted sampling' },
          detail: { es: 'mayor peso, mayor probabilidad', en: 'higher weight, higher odds' },
        },
        {
          id: 'winner',
          kind: 'terminal',
          col: 1,
          row: 4,
          label: { es: 'Modal y confeti', en: 'Modal and confetti' },
          detail: { es: 'anuncia el premio ganador', en: 'announces the winning prize' },
        }
      ],
      edges: [
        { from: 'prizes', to: 'sectors' },
        { from: 'sectors', to: 'sample' },
        { from: 'sample', to: 'winner', label: { es: 'se detiene', en: 'it stops' }, tone: 'positive' },
      ],
    },
  },
  { //ai-visual-object-detection
    slug: 'ai-visual-object-detection',
    title: {
      es: 'Visión por IA: objetos, formas y distancias',
      en: 'AI Vision: Objects, Shapes & Distances',
    },
    category: {
      es: 'Automatización & IA',
      en: 'Automation & AI',
    },
    summary: {
      es: 'Plataforma de visión por computadora que detecta objetos y personas en video en vivo, reconoce formas y mide la distancia entre elementos para registrar cada evento con contexto. Combina segmentación visual, orquestación multi-agente, caché Redis y un asistente RAG sobre documentación operativa.',
      en: 'Computer-vision platform that detects objects and people in live video, recognizes shapes and measures the distance between them, then logs each event with context. It combines visual segmentation, multi-agent orchestration, Redis caching and a RAG assistant grounded in operational documentation.',
    },
    challenge: {
      es: 'Revisar varias cámaras a la vez a ojo deja puntos ciegos: un objeto que entra en una zona restringida o dos personas que se acercan demasiado pueden pasar inadvertidos, y cuando alguien lo nota el evento rara vez queda documentado. Añadir consultas frecuentes sobre estado y protocolos, sin saturar la base de datos ni aceptar respuestas inventadas, obliga a integrar visión, backend y agentes en un solo flujo auditable.',
      en: 'Watching several camera feeds at once leaves blind spots: an object entering a restricted area or two people getting too close can go unnoticed, and by the time someone spots it the event is rarely documented. Add frequent status and protocol queries — without overloading the database or accepting made-up answers — and vision, backend and agents have to run as one auditable flow.',
    },
    solution: {
      es: 'Un pipeline de detección y segmentación sobre el video en vivo delimita objetos y personas, reconoce formas y calcula distancias métricas con la calibración de cada cámara; los umbrales se ajustan por zona. Cada evento se registra con marca temporal y severidad. La plataforma se aai-visual-object-detectionpoya en cuatro capas: un grafo de agentes con herramientas y una secuencia de escritura protegida para que solo se registren eventos verificados; un API Gateway con Redis para las lecturas frecuentes y PostgreSQL como historial; un motor RAG con embeddings y búsqueda vectorial sobre manuales y registros; y una base de código compartida para desplegar en Android, iOS y web.',
      en: "A detection and segmentation pipeline works on live video to outline objects and people, recognize shapes and compute metric distances using each camera's calibration; thresholds are set per zone. Every event is timestamped and classified by severity. The platform rests on four layers: an agent graph with tools and a guarded write sequence so only verified events are recorded; an API Gateway with Redis for frequent reads and PostgreSQL as the audit history; a RAG engine with embeddings and vector search over manuals and past records; and a shared codebase that ships to Android, iOS and web.",
    },
    benefits: {
      es: [
        'Detección y segmentación de objetos y personas sobre video en vivo, sin revisión cuadro por cuadro.',
        'Distancias métricas calculadas con la calibración de cada cámara y umbrales ajustables por zona.',
        'Eventos registrados con marca temporal, severidad y evidencia visual.',
        'Solo los eventos verificados pasan a la secuencia de escritura, lo que evita falsas alertas en el historial.',
        'Lecturas de estado resueltas en Redis y un historial consistente en PostgreSQL.',
        'Asistente RAG que responde con manuales y registros reales, sin inventar respuestas.',
        'Una sola base de código y un solo equipo para Android, iOS y la consola web.',
      ],
      en: [
        'Object and person detection and segmentation on live video, with no frame-by-frame review.',
        "Metric distances from each camera's calibration, with thresholds you can adjust per zone.",
        'Events logged with a timestamp, severity and visual evidence.',
        'Only verified events enter the write sequence, keeping false alerts out of the record.',
        'Status reads served from Redis, with a consistent audit history in PostgreSQL.',
        'RAG assistant answers from real manuals and records instead of making things up.',
        'One codebase and one team for Android, iOS and the web console.',
      ],
    },
    stack: {
      es: 'Computer Vision · Instance Segmentation · LangGraph · GPT-4 / Claude / Llama · FAISS / Pinecone · Redis · PostgreSQL · API Gateway · Flutter · React Native · Kotlin · .NET',
      en: 'Computer Vision · Instance Segmentation · LangGraph · GPT-4 / Claude / Llama · FAISS / Pinecone · Redis · PostgreSQL · API Gateway · Flutter · React Native · Kotlin · .NET',
    },
    img: 'portfolio/ai-visual-object-detection-cover.webp',
    imgWidth: 2048,
    imgHeight: 1151,
    imgMobile: 'portfolio/ai-visual-object-detection-cover_mobile.webp',
    imgMobileWidth: 2303,
    contactCta: 'hire',
    relatedServices: [],
    featured: true,
    order: 5,
    workflows: [
      {
        title: {
          es: '1. Orquestación multi-agente con escritura protegida',
          en: '1. Multi-agent orchestration with guarded writes',
        },
        caption: {
          es: 'El asistente consulta detecciones, distancias e historial con sus herramientas. Solo los eventos que requieren registro entran en la secuencia de escritura protegida; el resto se descarta sin tocar la base de datos.',
          en: 'The assistant checks detections, distances and history through its tools. Only events that need a record enter the guarded write sequence; the rest are discarded without touching the database.',
        },
        nodes: [
          {
            id: 'start',
            kind: 'terminal',
            col: 1,
            row: 1,
            label: { es: '__START__', en: '__START__' },
            detail: { es: 'evento de cámara', en: 'camera event' },
          },
          {
            id: 'assistant',
            kind: 'step',
            col: 1,
            row: 2,
            label: { es: 'assistant', en: 'assistant' },
            detail: { es: 'analiza el evento', en: 'triage & reasoning' },
          },
          {
            id: 'assistant_tools',
            kind: 'step',
            col: 2,
            row: 2,
            label: { es: 'assistant_tools', en: 'assistant_tools' },
            detail: { es: 'detecciones · distancias · historial', en: 'detections · distances · history' },
          },
          {
            id: 'route',
            kind: 'decision',
            col: 1,
            row: 3,
            label: { es: '¿Requiere registro?', en: 'Needs a record?' },
            detail: { es: 'evento verificado', en: 'verified event' },
          },
          {
            id: 'discard',
            kind: 'terminal',
            col: 2,
            row: 3,
            label: { es: 'Descartar evento', en: 'Discard event' },
            detail: { es: 'sin escritura', en: 'no write' },
          },
          {
            id: 'enter_write',
            kind: 'step',
            col: 1,
            row: 4,
            label: { es: 'enter_write_sequence', en: 'enter_write_sequence' },
            detail: { es: 'bloquea la escritura', en: 'acquire write lock' },
          },
          {
            id: 'write_assistant',
            kind: 'step',
            col: 1,
            row: 5,
            label: { es: 'write_assistant', en: 'write_assistant' },
            detail: { es: 'redacta el evento', en: 'writes the event' },
          },
          {
            id: 'writer_tools',
            kind: 'step',
            col: 2,
            row: 5,
            label: { es: 'writer_sensitive_tools', en: 'writer_sensitive_tools' },
            detail: { es: 'alerta · evidencia', en: 'alert · evidence' },
          },
          {
            id: 'leave_write',
            kind: 'step',
            col: 1,
            row: 6,
            label: { es: 'leave_write_sequence', en: 'leave_write_sequence' },
            detail: { es: 'libera la escritura', en: 'release write lock' },
          },
          {
            id: 'end',
            kind: 'terminal',
            col: 1,
            row: 7,
            label: { es: '__END__', en: '__END__' },
            detail: { es: 'evento registrado', en: 'event recorded' },
          },
        ],
        edges: [
          { from: 'start', to: 'assistant', tone: 'positive' },
          { from: 'assistant', to: 'assistant_tools', dashed: true, tone: 'muted' },
          { from: 'assistant_tools', to: 'assistant', dashed: true, tone: 'positive' },
          { from: 'assistant', to: 'route', tone: 'positive' },
          { from: 'route', to: 'discard', label: { es: 'no', en: 'no' }, dashed: true, tone: 'muted' },
          { from: 'route', to: 'enter_write', label: { es: 'sí', en: 'yes' }, tone: 'positive' },
          { from: 'enter_write', to: 'write_assistant', tone: 'positive' },
          { from: 'write_assistant', to: 'writer_tools', dashed: true, tone: 'muted' },
          { from: 'writer_tools', to: 'write_assistant', dashed: true, tone: 'positive' },
          { from: 'write_assistant', to: 'leave_write', tone: 'positive' },
          { from: 'leave_write', to: 'end', tone: 'positive' },
        ],
      },
      {
        title: {
          es: '2. API, caché y persistencia',
          en: '2. API, cache and persistence',
        },
        caption: {
          es: 'Las lecturas de estado y eventos recientes salen de Redis. Si falta la clave, el servicio consulta PostgreSQL y deja la respuesta cacheada para la siguiente petición.',
          en: 'Status and recent-event reads come from Redis. On a cache miss, the service queries PostgreSQL and keeps the response cached for the next request.',
        },
        nodes: [
          {
            id: 'client',
            kind: 'terminal',
            col: 1,
            row: 1,
            label: { es: 'Cliente', en: 'Client' },
            detail: { es: 'consola · móvil', en: 'console · mobile' },
          },
          {
            id: 'gateway',
            kind: 'step',
            col: 2,
            row: 1,
            label: { es: 'API Gateway', en: 'API Gateway' },
            detail: { es: 'autenticación · límites', en: 'auth · rate limits' },
          },
          {
            id: 'redis',
            kind: 'decision',
            col: 3,
            row: 1,
            label: { es: 'Redis', en: 'Redis' },
            detail: { es: 'estado y eventos calientes', en: 'hot status & events' },
          },
          {
            id: 'backend',
            kind: 'step',
            col: 4,
            row: 1,
            label: { es: 'Backend Service', en: 'Backend Service' },
            detail: { es: 'reglas de visión y eventos', en: 'vision & event rules' },
          },
          {
            id: 'postgres',
            kind: 'terminal',
            col: 5,
            row: 1,
            label: { es: 'PostgreSQL', en: 'PostgreSQL' },
            detail: { es: 'historial e incidentes', en: 'history & incidents' },
          },
        ],
        edges: [
          { from: 'client', to: 'gateway', label: { es: 'Request', en: 'Request' }, tone: 'neutral' },
          { from: 'gateway', to: 'redis', tone: 'neutral' },
          { from: 'redis', to: 'client', label: { es: 'Cache Hit', en: 'Cache Hit' }, dashed: true, tone: 'positive', route: 'bottom' },
          { from: 'redis', to: 'backend', label: { es: 'Cache Miss', en: 'Cache Miss' }, tone: 'muted' },
          { from: 'backend', to: 'postgres', tone: 'neutral' },
          { from: 'backend', to: 'redis', label: { es: 'cachea', en: 'caches' }, dashed: true, tone: 'muted' },
        ],
      },
      {
        title: {
          es: '3. Arquitectura RAG (generación aumentada por recuperación)',
          en: '3. RAG architecture (retrieval-augmented generation)',
        },
        caption: {
          es: 'La ingesta indexa manuales y registros en una base vectorial. En cada consulta, el sistema recupera los fragmentos más cercanos, los adjunta a la pregunta y el LLM responde solo con ese contexto.',
          en: 'Ingestion indexes manuals and records into a vector store. At query time, the system retrieves the closest chunks, attaches them to the question and the LLM answers from that context alone.',
        },
        nodes: [
          {
            id: 'sources',
            kind: 'terminal',
            col: 1,
            row: 1,
            label: { es: '1. Fuentes', en: '1. Sources' },
            detail: { es: 'PDF · web · base de datos', en: 'PDFs · web · database' },
          },
          {
            id: 'splitter',
            kind: 'step',
            col: 1,
            row: 2,
            label: { es: '2. Fragmentación', en: '2. Chunking' },
            detail: { es: 'chunks con solapamiento', en: 'chunks with overlap' },
          },
          {
            id: 'embedModel',
            kind: 'step',
            col: 1,
            row: 3,
            label: { es: '3. Embeddings', en: '3. Embeddings' },
            detail: { es: 'un vector por fragmento', en: 'one vector per chunk' },
          },
          {
            id: 'vectorDb',
            kind: 'terminal',
            col: 1,
            row: 4,
            label: { es: '4. Base vectorial', en: '4. Vector store' },
            detail: { es: 'FAISS · Pinecone', en: 'FAISS · Pinecone' },
          },
          {
            id: 'query',
            kind: 'terminal',
            col: 2,
            row: 1,
            label: { es: 'Consulta', en: 'Query' },
            detail: { es: 'pregunta del operador', en: 'operator question' },
          },
          {
            id: 'queryEmbed',
            kind: 'step',
            col: 2,
            row: 2,
            label: { es: 'Embedding de consulta', en: 'Query embedding' },
            detail: { es: 'mismo modelo', en: 'same model' },
          },
          {
            id: 'similarity',
            kind: 'step',
            col: 2,
            row: 4,
            label: { es: 'Búsqueda por similitud', en: 'Similarity search' },
            detail: { es: 'coseno · top-k', en: 'cosine · top-k' },
          },
          {
            id: 'context',
            kind: 'step',
            col: 2,
            row: 5,
            label: { es: 'Contexto aumentado', en: 'Augmented context' },
            detail: { es: 'consulta + fragmentos', en: 'query + retrieved chunks' },
          },
          {
            id: 'llm',
            kind: 'step',
            col: 3,
            row: 5,
            label: { es: 'LLM', en: 'LLM' },
            detail: { es: 'GPT-4 · Claude · Llama', en: 'GPT-4 · Claude · Llama' },
          },
          {
            id: 'response',
            kind: 'step',
            col: 3,
            row: 6,
            label: { es: 'Respuesta', en: 'Response' },
            detail: { es: 'con fuentes citadas', en: 'with cited sources' },
          },
          {
            id: 'answer',
            kind: 'terminal',
            col: 3,
            row: 7,
            label: { es: 'Operador', en: 'Operator' },
            detail: { es: 'respuesta verificable', en: 'verifiable answer' },
          },
        ],
        edges: [
          { from: 'sources', to: 'splitter', tone: 'neutral' },
          { from: 'splitter', to: 'embedModel', tone: 'neutral' },
          { from: 'embedModel', to: 'vectorDb', tone: 'neutral' },
          { from: 'query', to: 'queryEmbed', tone: 'positive' },
          { from: 'queryEmbed', to: 'similarity', tone: 'positive' },
          { from: 'vectorDb', to: 'similarity', label: { es: 'recupera', en: 'retrieve' }, dashed: true, tone: 'muted' },
          { from: 'similarity', to: 'context', label: { es: 'top-k', en: 'top-k' }, tone: 'positive' },
          { from: 'context', to: 'llm', tone: 'positive' },
          { from: 'llm', to: 'response', tone: 'positive' },
          { from: 'response', to: 'answer', tone: 'positive' },
        ],
      },
      {
        title: {
          es: '4. Android, iOS y web desde una base de código',
          en: '4. Android, iOS and web from one codebase',
        },
        caption: {
          es: 'Un solo equipo mantiene la interfaz y la lógica de dominio compartidas con Flutter, React Native, Kotlin o .NET. Cada plataforma recibe su adaptador y la consola web consume la misma API de eventos.',
          en: 'A single team maintains the shared UI and domain logic with Flutter, React Native, Kotlin or .NET. Each platform gets its adapter, and the web console consumes the same event API.',
        },
        nodes: [
          {
            id: 'shared',
            kind: 'step',
            col: 2,
            row: 1,
            label: { es: 'Base compartida', en: 'Shared codebase' },
            detail: { es: 'UI + lógica de dominio', en: 'UI + domain logic' },
          },
          {
            id: 'android',
            kind: 'terminal',
            col: 1,
            row: 2,
            label: { es: 'Android', en: 'Android' },
            detail: { es: 'adaptador nativo', en: 'native adapter' },
          },
          {
            id: 'ios',
            kind: 'terminal',
            col: 2,
            row: 2,
            label: { es: 'iOS', en: 'iOS' },
            detail: { es: 'adaptador nativo', en: 'native adapter' },
          },
          {
            id: 'web',
            kind: 'terminal',
            col: 3,
            row: 2,
            label: { es: 'Consola web', en: 'Web console' },
            detail: { es: 'alertas · Event Log', en: 'alerts · Event Log' },
          },
        ],
        edges: [
          { from: 'shared', to: 'android', tone: 'positive' },
          { from: 'shared', to: 'ios', tone: 'positive' },
          { from: 'shared', to: 'web', tone: 'positive' },
        ],
      },
    ],
  },
  { //therapy-booking-site
    slug: 'therapy-booking-site',
    title: {
      es: 'Alchemy with Mafy - Landing & reservas',
      en: 'Alchemy with Mafy - Landing & booking',
    },
    category: {
      es: 'Landing & agenda',
      en: 'Landing & scheduling',
    },
    summary: {
      es: 'Landing page con agenda nativa en React sincronizada con Google Calendar, cambio de idioma EN/ES inmediato y la opción de sustituir el calendario por un embed de cal.com sin reescribir la página.',
      en: 'One-page landing with a native React calendar synced to Google Calendar, instant EN/ES language switching and the option to replace the calendar with a cal.com embed without rewriting the page.',
    },
    challenge: {
      es: 'Mostrar disponibilidad real sin depender de un embed externo y sin exponer credenciales en el cliente: el calendario debía reflejar la agenda del negocio, respetar la zona horaria de cada visitante y dejar abierta la posibilidad de cambiar a un proveedor externo si el negocio lo decidiera.',
      en: 'Showing real availability without relying on an external embed and without exposing credentials on the client: the calendar had to reflect the business schedule, respect each visitor\'s time zone and keep the door open to switching to an external provider if the business decided to.',
    },
    solution: {
      es: 'Calendario propio construido con React (react-day-picker cargado con lazy + Suspense) y sincronizado con Google Calendar mediante service account: una función serverless firma un JWT RS256 con jose, obtiene el token OAuth y consulta la API de FreeBusy, sin claves en el cliente. El cliente agrupa los slots y los formatea con Intl.DateTimeFormat en la zona del visitante (ventana de 8 semanas, aviso mínimo de 12 h, slots de 60 min y dos rangos diarios). La rama alternativa sustituye el calendario por el embed de cal.com, con tema y color de marca configurables.',
      en: 'A self-managed calendar built with React (react-day-picker loaded with lazy + Suspense) and synced to Google Calendar through a service account: a serverless function signs an RS256 JWT with jose, gets the OAuth token and queries the FreeBusy API, with no keys on the client. The client groups slots and formats them with Intl.DateTimeFormat in the visitor\'s time zone (8-week window, 12 h minimum notice, 60 min slots and two daily ranges). The alternative branch swaps the calendar for the cal.com embed, with configurable theme and brand color.',
    },
    benefits: {
      es: [
        'Agenda nativa en React sincronizada con Google Calendar, sin claves expuestas en el cliente.',
        'Disponibilidad siempre en la zona horaria del visitante, calculada con Intl.DateTimeFormat.',
        'Calendario cargado bajo demanda (lazy + Suspense) para no inflar el bundle inicial.',
        'Opción de sustituir el calendario por un embed de cal.com sin reescribir la landing.',
        'Cambio de idioma EN/ES inmediato, sin traducciones en tiempo real ni recarga.',
        'Temas claro y oscuro, con prefers-reduced-motion respetado.',
        'LCP móvil 340 ms y escritorio 392 ms (CDP, 4G simulada), FCP igual y CLS 0.',
        'Transferencia total ≈205 KB; bundle inicial ≈86 KB gzip + CSS ≈8.7 KB gzip.',
        'Fuentes WOFF2 autoalojadas con preload, sin hojas de Google Fonts.',
      ],
      en: [
        'Native React calendar synced with Google Calendar, no keys exposed on the client.',
        'Availability always in the visitor\'s time zone, computed with Intl.DateTimeFormat.',
        'Calendar loaded on demand (lazy + Suspense) to keep the initial bundle small.',
        'Option to swap the calendar for a cal.com embed without rewriting the landing.',
        'Instant EN/ES language switching, with no real-time translation and no reload.',
        'Light and dark themes, with prefers-reduced-motion respected.',
        'LCP mobile 340 ms and desktop 392 ms (CDP, simulated 4G), same FCP and CLS 0.',
        'Total transfer ≈205 KB; initial bundle ≈86 KB gzip + CSS ≈8.7 KB gzip.',
        'Self-hosted WOFF2 fonts with preload, no Google Fonts stylesheets.',
      ],
    },
    stack: {
      es: 'React 19 · TypeScript · Vite 8 · Tailwind 4 · react-day-picker (lazy) · jose · Google Calendar FreeBusy API',
      en: 'React 19 · TypeScript · Vite 8 · Tailwind 4 · react-day-picker (lazy) · jose · Google Calendar FreeBusy API',
    },
    img: 'portfolio/therapy-booking-site-cover.webp',
    imgWidth: 1280,
    imgHeight: 800,
    imgMobile: 'portfolio/therapy-booking-site-cover_mobile.webp',
    imgMobileWidth: 768,
    demoUrl: 'https://www.alchemywithmafy.com/',
    contactCta: 'hire',
    relatedServices: [],
    featured: true,
    order: 6,
  },
  { //link2media-bot
    slug: 'link2media-bot',
    title: {
      es: 'Link2Media: descargador multimedia bajo demanda',
      en: 'Link2Media: On-Demand Media Downloader',
    },
    category: {
      es: 'Media & automatización',
      en: 'Media & Automation',
    },
    summary: {
      es: 'Bot de Telegram autoalojado que convierte un enlace de Instagram o TikTok en los archivos originales (fotos, carruseles y videos y los entrega en el chat con compresión automática cuando superan el límite de 50 MB de la Bot API.',
      en: 'Self-hosted Telegram bot that turns an Instagram or TikTok link into the original files — photos, carousels and videos — and delivers them to the chat, compressing automatically when they exceed the 50 MB Bot API limit.',
    },
    challenge: {
      es: 'Un solo enlace esconde tres problemas distintos: Instagram sirve el material a través de una sesión iniciada y un CDN, TikTok mezcla videos, publicaciones de fotos y enlaces cortos, y Telegram rechaza archivos de más de 50 MB y limita a 10 los elementos de un grupo. Entregar los archivos originales de forma consistente obliga a resolver los tres sin dejar archivos temporales ni bloquear el bot frente al servidor.',
      en: 'A single link hides three different problems: Instagram serves media through a logged-in session and a CDN, TikTok mixes videos, photo posts and short links, and Telegram refuses files over 50 MB while capping a media group at 10 items. Delivering the original files consistently means solving all three without leaking temp files or blocking the bot.',
    },
    solution: {
      es: 'Un pipeline modular: extrae y normaliza el enlace, lo entrega al descargador de la plataforma (instaloader para Instagram, yt-dlp para TikTok), comprueba el tamaño y comprime solo lo que supera el límite, y entrega fotos como documento, videos como video nativos y carruseles en grupos de 10 con captions seguros en UTF-16. Las descargas corren de una en una, los archivos temporales se borran en un finally y las sesiones de Instagram rotan con un cooldown de 15 minutos. La descarga del CDN de Instagram usa una petición anónima con las cookies de la sesión: reutilizar la sesión completa enviaba el Host de la API al CDN y devolvía 404.',
      en: 'A modular pipeline: extract and normalize the link, hand it to the platform downloader (instaloader for Instagram, yt-dlp for TikTok), check the size and compress only what exceeds the limit, then deliver photos as documents, videos as video and carousels in 10-item groups with UTF-16-safe captions. Downloads run one at a time, temp files are deleted in a finally block, and Instagram sessions rotate with a 15-minute cooldown. Instagram CDN downloads use an anonymous request carrying only the session cookies: reusing the full session sent the API Host header to the CDN and returned 404.',
    },
    benefits: {
      es: [
        'Entra un enlace y salen los archivos originales: posts, carruseles y reels de Instagram; videos y posts de fotos de TikTok.',
        'Las fotos y los elementos de carrusel llegan como documentos, así Telegram no los recomprime.',
        'Los archivos de más de 50 MB se comprimen para que pasen y el caption avisa de la compresión.',
        'Los carruseles largos se parten en grupos de 10 con el caption solo en el primer elemento.',
        'Los archivos temporales se borran tanto al terminar como al fallar; solo se procesa una descarga a la vez.',
        '`/status` informa el uptime del host y una medición real de velocidad; el servicio se reinicia si falla.',
      ],
      en: [
        'One link in, original files out: Instagram posts, carousels and reels; TikTok videos and photo posts.',
        'Photos and carousel items arrive as documents, so Telegram does not recompress them.',
        'Files above 50 MB are compressed to fit and the caption states that compression was applied.',
        'Long carousels are split into groups of 10 with the caption on the first item only.',
        'Temp files are removed on success and on failure; only one download runs at a time.',
        '`/status` reports host uptime and a live download-speed sample; the service restarts on failure.',
      ],
    },
    stack: {
      es: 'Python 3.12 · python-telegram-bot 22 · instaloader · yt-dlp · httpx · Pillow · imageio-ffmpeg · pytest',
      en: 'Python 3.12 · python-telegram-bot 22 · instaloader · yt-dlp · httpx · Pillow · imageio-ffmpeg · pytest',
    },
    img: 'portfolio/link2media-bot-cover.webp',
    imgWidth: 2688,
    imgHeight: 1512,
    imgMobile: 'portfolio/link2media-bot-cover_mobile.webp',
    imgMobileWidth: 1536,
    githubUrl: 'https://github.com/lanettix101/link2media-pybot',
    contactCta: 'hire',
    relatedServices: [],
    featured: true,
    order: 3,
    workflow: {
      title: {
        es: 'Flujo de enlace a archivo',
        en: 'Link-to-file delivery flow',
      },
      caption: {
        es: 'Solo cambia el descargador según la plataforma; la normalización, el control de tamaño, la compresión y la entrega son comunes.',
        en: 'Only the downloader changes per platform; normalization, size check, compression and delivery are shared.',
      },
      nodes: [
        {
          id: 'links',
          kind: 'terminal',
          col: 1,
          row: 1,
          label: { es: 'Enlaces IG / TT', en: 'IG / TT links' },
          detail: { es: '1-5 por mensaje', en: '1-5 per message' },
        },
        {
          id: 'normalize',
          kind: 'step',
          col: 1,
          row: 2,
          label: { es: 'Normaliza el enlace', en: 'Normalize the link' },
          detail: { es: 'posts · reels · enlaces cortos', en: 'posts · reels · short links' },
        },
        {
          id: 'download',
          kind: 'step',
          col: 1,
          row: 3,
          label: { es: 'Descarga por plataforma', en: 'Platform downloader' },
          detail: { es: 'instaloader · yt-dlp', en: 'instaloader · yt-dlp' },
        },
        {
          id: 'size',
          kind: 'decision',
          col: 1,
          row: 4,
          label: { es: '¿Supera 50 MB?', en: 'Over 50 MB?' },
        },
        {
          id: 'compress',
          kind: 'step',
          col: 2,
          row: 3,
          label: { es: 'Comprime', en: 'Compress' },
          detail: { es: 'ffmpeg · JPEG', en: 'ffmpeg · JPEG' },
        },
        {
          id: 'deliver',
          kind: 'terminal',
          col: 2,
          row: 4,
          label: { es: 'Entrega en Telegram', en: 'Deliver to Telegram' },
          detail: { es: 'documento · video · galería de 10', en: 'document · video · 10-item groups' },
        },
        {
          id: 'cleanup',
          kind: 'terminal',
          col: 2,
          row: 5,
          label: { es: 'Borra archivos temporales', en: 'Deletes temp files' },
          detail: { es: 'incluso si falla', en: 'even on failure' },
        },
      ],
      edges: [
        { from: 'links', to: 'normalize' },
        { from: 'normalize', to: 'download' },
        { from: 'download', to: 'size' },
        { from: 'size', to: 'compress', label: { es: 'sí', en: 'yes' }, tone: 'positive' },
        { from: 'compress', to: 'deliver' },
        { from: 'size', to: 'deliver', label: { es: 'no', en: 'no' }, tone: 'muted' },
        { from: 'deliver', to: 'cleanup' },
      ],
    },
  },
];
