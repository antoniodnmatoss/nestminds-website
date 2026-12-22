// ==========================================================================
// nestminds · conteúdo da V1 (homepage + Corporate + International).
// Trilingue: PT (base) + EN + ES, via helper T() (ver lib/i18n.ts).
// Dados por confirmar ficam em settings.ts; nunca inventar contactos,
// credenciais ou preços. Editar aqui para iterar o conteúdo.
// ==========================================================================

import { T, type Tri } from '../lib/i18n';

export type NavItem = { label: Tri; href: string; newTab?: boolean };
export type Card = { icon: string; title: Tri; text: Tri; featured?: boolean; img?: string; imgSmall?: string; imgFull?: string };
export type SelectOption = { value: string; t: Tri };
export type FormField =
  | { kind: 'text' | 'email' | 'tel'; name: string; label: Tri; required?: boolean }
  | { kind: 'select'; name: string; label: Tri; required?: boolean; options: SelectOption[] }
  | { kind: 'textarea'; name: string; label: Tri; required?: boolean };

// ------------------------------------------------- CONTEÚDO COMUM (partilhado)
export const common = {
  // Preço único (item 20). Valor central em settings.price.
  priceLine: T('Todas as consultas custam 70 €.', 'Every session costs €70.', 'Todas las consultas cuestan 70 €.'),
  // Nota de privacidade junto à recolha (item 03) + ligação à política.
  privacyNote: T(
    'Usamos os teus dados para responder ao pedido. Evita incluir informação de saúde.',
    'We use your details to respond to your request. Please leave out any health information.',
    'Usamos tus datos para responder a tu solicitud. Evita incluir información de salud.',
  ),
  policyLinkText: T('Como usamos os teus dados', 'How we use your data', 'Cómo usamos tus datos'),
  // Mapa (item 23): mostrado de imediato (decisão de António).
  map: {
    addressPt: 'Praça Rainha Dona Filipa 3, Lumiar, Lisboa', // sempre em PT para pesquisa
    show: T('Mostrar mapa do Google', 'Show Google map', 'Mostrar el mapa de Google'),
    explain: T(
      'Ao mostrar o mapa, o teu navegador comunica com a Google.',
      'Showing the map lets your browser connect to Google.',
      'Al mostrar el mapa, tu navegador se conecta con Google.',
    ),
    title: T('Mapa da localização no Lumiar, Lisboa', 'Map of the location in Lumiar, Lisbon', 'Mapa de la ubicación en Lumiar, Lisboa'),
    open: T('Abrir no Google Maps', 'Open in Google Maps', 'Abrir en Google Maps'),
    embedSrc: 'https://maps.google.com/maps?q=Pra%C3%A7a+Rainha+Dona+Filipa+3,+Lumiar,+Lisboa&z=16&output=embed',
  },
};

// --------------------------------------------------------------- HOMEPAGE
export const home = {
  lang: 'pt-PT',
  meta: {
    title: T(
      'nestminds · Psicologia clínica em Lisboa e online',
      'nestminds · Clinical psychology in Lisbon and online',
      'nestminds · Psicología clínica en Lisboa y en línea',
    ),
    description: T(
      'Equipa de psicologia para crianças, adolescentes e adultos, presencial em Lisboa e online, com particular dedicação à neurodivergência. Marque uma consulta.',
      'Psychology team for children, teenagers and adults, in person in Lisbon and online, with a particular focus on neurodivergence. Request an appointment.',
      'Equipo de psicología para niños, adolescentes y adultos, presencial en Lisboa y en línea, con especial dedicación a la neurodivergencia. Solicita una cita.',
    ),
  },
  nav: [
    { label: T('Sobre nós', 'About us', 'Sobre nosotros'), href: '#sobre' },
    { label: T('Especialidades', 'Specialties', 'Especialidades'), href: '#especialidades' },
    { label: T('Corporate', 'Corporate', 'Corporate'), href: '/corporate', newTab: true },
    { label: T('International', 'International', 'International'), href: '/international', newTab: true },
    { label: T('Contacto', 'Contact', 'Contacto'), href: '#contacto' },
  ] as NavItem[],
  hero: {
    eyebrow: T(
      'Lumiar, Lisboa · Presencial e online',
      'Lumiar, Lisbon · In person and online',
      'Lumiar, Lisboa · Presencial y online',
    ),
    h1: T(
      'Psicologia para diferentes formas de sentir, pensar e viver.',
      'Psychology for different ways of feeling, thinking and living.',
      'Psicología para distintas formas de sentir, pensar y vivir.',
    ),
    text: T(
      'Acompanhamos crianças, adolescentes, adultos e casais em situações de ansiedade, mudança ou dificuldades nas relações. Dedicamos especial atenção à neurodivergência, nomeadamente PHDA e Autismo, com uma equipa especializada.',
      'We support children, teenagers, adults and couples through change, anxiety and relationship difficulties. We pay special attention to neurodivergence, namely ADHD and autism, with a specialised team.',
      'Acompañamos a niños, adolescentes, adultos y parejas en momentos de cambio, ansiedad o dificultades en sus relaciones. Prestamos especial atención a la neurodivergencia, en concreto TDAH y autismo, con un equipo especializado.',
    ),
    ctaPrimary: { label: T('Pedir uma consulta', 'Request an appointment', 'Solicitar una cita'), href: '#contacto' },
    ctaSecondary: { label: T('Ver áreas de apoio', 'Explore our services', 'Ver áreas de apoyo'), href: '#especialidades' },
  },
  sobre: {
    title: T('Sobre nós', 'About us', 'Sobre nosotros'),
    paras: [
      T(
        'A nestminds nasceu da vontade de construir um projeto de psicologia que valoriza a diversidade humana e respeita as diferentes formas de pensar, sentir e viver.',
        'Nestminds was born from the wish to build a psychology project that values human diversity and respects different ways of thinking, feeling and living.',
        'Nestminds nació de la voluntad de construir un proyecto de psicología que valora la diversidad humana y respeta las distintas formas de pensar, sentir y vivir.',
      ),
      T(
        'Com origem na experiência clínica da Inês na área da neurodivergência ao longo da vida, reúne profissionais com uma visão comum: uma prática sustentada pelo conhecimento científico, pela relação terapêutica e pelo respeito por cada pessoa.',
        'Rooted in Inês’s clinical experience in neurodivergence across the lifespan, it brings together professionals who share one vision: a practice grounded in scientific knowledge, the therapeutic relationship and respect for each person.',
        'Con origen en la experiencia clínica de Inês en la neurodivergencia a lo largo de la vida, reúne a profesionales con una visión común: una práctica sustentada en el conocimiento científico, la relación terapéutica y el respeto por cada persona.',
      ),
      T(
        'A neurodivergência é um dos pilares da nossa identidade clínica, mas acompanhamos crianças, adolescentes e adultos perante diferentes desafios ao longo da vida, sempre com um olhar atento à individualidade de cada um.',
        'Neurodivergence is one of the pillars of our clinical identity, but we support children, adolescents and adults through different challenges across life, always with close attention to each person’s individuality.',
        'La neurodivergencia es uno de los pilares de nuestra identidad clínica, pero acompañamos a niños, adolescentes y adultos ante distintos desafíos a lo largo de la vida, siempre con una mirada atenta a la individualidad de cada uno.',
      ),
    ] as Tri[],
    // Frase de localização com "nestspaces" como ligação (prefixo + link + sufixo).
    location: {
      prefix: T('Estamos no', 'We’re based at', 'Estamos en'),
      suffix: T(
        ', no Lumiar, em Lisboa, e também fazemos consultas online para todo o mundo.',
        ', in Lumiar, Lisbon, and we also offer online sessions worldwide.',
        ', en Lumiar, Lisboa, y también hacemos consultas en línea para todo el mundo.',
      ),
    },
    // Frase-manifesto destacada (laranja).
    manifesto: T(
      'Não há uma só forma de viver. Ajudamos-te a encontrar a tua.',
      'There isn’t one way to live. We help you find yours.',
      'No hay una sola forma de vivir. Te ayudamos a encontrar la tuya.',
    ),
    founder: {
      // Legenda com o nome como ligação ao LinkedIn (item ajustado por António).
      captionPrefix: T('', '', ''),
      name: 'Inês Teixeira de Matos',
      captionSuffix: T(', Psicóloga, a nossa fundadora.', ', Psychologist, our founder.', ', Psicóloga, nuestra fundadora.'),
      linkedin: 'https://www.linkedin.com/in/inesmatospe/',
    },
  },
  especialidades: {
    title: T('Especialidades e serviços', 'Specialties & services', 'Especialidades y servicios'),
    intro: T(
      'A neurodivergência é uma área de especial dedicação na nestminds. Acompanhamos também crianças, adolescentes e adultos com outras necessidades de saúde psicológica, e desenvolvemos serviços para empresas e para a comunidade internacional.',
      'Neurodivergence is an area of special dedication at nestminds. We also support children, adolescents and adults with other psychological-health needs, and we develop services for companies and for the international community.',
      'La neurodivergencia es un área de especial dedicación en nestminds. También acompañamos a niños, adolescentes y adultos con otras necesidades de salud psicológica, y desarrollamos servicios para empresas y para la comunidad internacional.',
    ),
    // Ordem pedida: PHDA, Autismo, Infância, Adolescência, Adultos, Envelhecimento, Terapia de casal.
    cards: [
      {
        icon: 'focus', featured: true, img: 'phda',
        title: T('PHDA', 'ADHD', 'TDAH'),
        text: T(
          'Avaliação e acompanhamento psicológico, com foco na compreensão do funcionamento individual e nas necessidades do dia a dia.',
          'Assessment and psychological support, focused on understanding individual functioning and everyday needs.',
          'Evaluación y acompañamiento psicológico, centrados en comprender el funcionamiento individual y las necesidades del día a día.',
        ),
      },
      {
        icon: 'brain', featured: true, img: 'autismo',
        title: T('Autismo', 'Autism', 'Autismo'),
        text: T(
          'Avaliação e acompanhamento orientados para as necessidades, experiências e características individuais de cada pessoa.',
          'Assessment and support oriented to each person’s individual needs, experiences and characteristics.',
          'Evaluación y acompañamiento orientados a las necesidades, experiencias y características individuales de cada persona.',
        ),
      },
      {
        icon: 'child', img: 'infancia',
        title: T('Infância', 'Childhood', 'Infancia'),
        text: T(
          'Apoio ao desenvolvimento emocional e psicológico das crianças, articulando com todo o sistema da criança.',
          'Support for children’s emotional and psychological development, working with the child’s whole support system.',
          'Apoyo al desarrollo emocional y psicológico de los niños, coordinándonos con todo el sistema del niño.',
        ),
      },
      {
        icon: 'academy', img: 'adolescencia',
        title: T('Adolescência', 'Adolescence', 'Adolescencia'),
        text: T(
          'Acompanhamento psicológico dos desafios emocionais, escolares, sociais e familiares desta fase da vida.',
          'Psychological support for the emotional, academic, social and family challenges of this stage of life.',
          'Acompañamiento psicológico de los desafíos emocionales, escolares, sociales y familiares de esta etapa de la vida.',
        ),
      },
      {
        icon: 'adult', img: 'adultos',
        title: T('Adultos', 'Adults', 'Adultos'),
        text: T(
          'Acompanhamento psicológico de questões emocionais, relacionais, ansiedade, stress e momentos de mudança.',
          'Psychological support for emotional and relational concerns, anxiety, stress and moments of change.',
          'Acompañamiento psicológico de cuestiones emocionales, relacionales, ansiedad, estrés y momentos de cambio.',
        ),
      },
      {
        icon: 'couple', img: 'terapia-de-casal',
        title: T('Terapia de casal', 'Couples therapy', 'Terapia de pareja'),
        text: T(
          'Espaço para melhorar a comunicação, compreender conflitos e fortalecer a relação entre o casal.',
          'A space to improve communication, understand conflict and strengthen the relationship between partners.',
          'Un espacio para mejorar la comunicación, comprender los conflictos y fortalecer la relación de pareja.',
        ),
      },
    ] as Card[],
    linkCards: [
      {
        icon: 'talk', img: 'corporate', href: '/corporate',
        title: T('Para empresas', 'For companies', 'Para empresas'),
        text: T(
          'Formação e workshops para prevenir o burnout, gerir o stress e melhorar a comunicação em equipa.',
          'Training and workshops to prevent burnout, manage stress and improve team communication.',
          'Formación y talleres para prevenir el burnout, gestionar el estrés y mejorar la comunicación en equipo.',
        ),
        cta: T('Ver programas para equipas', 'See team programmes', 'Ver programas para equipos'),
      },
      {
        icon: 'globe', img: 'international', href: '/international',
        title: T('Consultas internacionais', 'International sessions', 'Consultas internacionales'),
        text: T(
          'Apoio psicológico em português, inglês, espanhol ou italiano. Em Lisboa ou online.',
          'Psychological support in Portuguese, English, Spanish or Italian. In Lisbon or online.',
          'Apoyo psicológico en portugués, inglés, español o italiano. En Lisboa o en línea.',
        ),
        cta: T('Ver opções de consulta', 'See session options', 'Ver opciones de consulta'),
      },
    ],
  },
  contacto: {
    title: T('Vamos conversar', 'Let’s talk', 'Hablemos'),
    text: T(
      'Para marcar uma consulta ou esclarecer uma dúvida, envia-nos uma mensagem.',
      'To book a session or ask a question, send us a message.',
      'Para pedir una cita o resolver una duda, envíanos un mensaje.',
    ),
    infoTitle: T('Informação', 'Information', 'Información'),
    herePrefix: T('Estamos no', 'We’re at', 'Estamos en'),
    hereSuffix: T(
      ', no Lumiar, Praça Rainha Dona Filipa 3, Lisboa.',
      ', in Lumiar, Praça Rainha Dona Filipa 3, Lisbon.',
      ', en Lumiar, Praça Rainha Dona Filipa 3, Lisboa.',
    ),
    whatsappLabel: T('WhatsApp', 'WhatsApp', 'WhatsApp'),
    phoneLabel: T('Telefone', 'Phone', 'Teléfono'),
    emailLabel: T('E-mail', 'Email', 'Correo'),
    onlineLabel: T('Consultas', 'Sessions', 'Consultas'),
    onlineValue: T('Mediante marcação e disponibilidade', 'By appointment, subject to availability', 'Mediante cita y disponibilidad'),
    mapsCta: T('Ver no Google Maps ↗', 'View on Google Maps ↗', 'Ver en Google Maps ↗'),
    sensitive: T(
      'Este é um pedido de contacto, não uma recolha de historial clínico. Por favor, não inclua dados de saúde sensíveis nesta mensagem.',
      'This is a contact request, not a clinical intake. Please don’t include sensitive health information in this message.',
      'Esto es una solicitud de contacto, no una recogida de historial clínico. Por favor, no incluyas datos de salud sensibles en este mensaje.',
    ),
    submit: T('Enviar mensagem', 'Send message', 'Enviar mensaje'),
    fields: [
      { kind: 'text', name: 'name', label: T('Nome', 'Name', 'Nombre'), required: true },
      { kind: 'email', name: 'email', label: T('E-mail', 'Email', 'Correo electrónico'), required: true },
      { kind: 'tel', name: 'phone', label: T('Telefone (opcional)', 'Phone (optional)', 'Teléfono (opcional)') },
      {
        kind: 'select', name: 'assunto', label: T('Assunto', 'Subject', 'Asunto'), required: true,
        options: [
          { value: 'Pedido de consulta', t: T('Pedido de consulta', 'Appointment request', 'Solicitud de cita') },
          { value: 'Informação sobre serviços', t: T('Informação sobre serviços', 'Information about services', 'Información sobre servicios') },
          { value: 'Outro assunto', t: T('Outro assunto', 'Other', 'Otro asunto') },
        ],
      },
      { kind: 'textarea', name: 'message', label: T('Mensagem (opcional)', 'Message (optional)', 'Mensaje (opcional)') },
    ] as FormField[],
  },
};

// -------------------------------------------------------------- CORPORATE
export const corporate = {
  lang: 'pt-PT',
  meta: {
    title: T(
      'nestminds Corporate · Saúde psicológica para empresas',
      'nestminds Corporate · Psychological wellbeing for companies',
      'nestminds Corporate · Salud psicológica para empresas',
    ),
    description: T(
      'Formação, workshops e programas de bem-estar psicológico para empresas e organizações, por profissionais de psicologia. Peça uma proposta à medida.',
      'Training, workshops and psychological-wellbeing programmes for companies and organisations, by psychology professionals. Request a tailored proposal.',
      'Formación, talleres y programas de bienestar psicológico para empresas y organizaciones, por profesionales de la psicología. Pide una propuesta a medida.',
    ),
  },
  suffix: 'Corporate',
  nav: [
    { label: T('Serviços', 'Services', 'Servicios'), href: '#servicos' },
    { label: T('Para quem', 'Who it’s for', 'Para quién'), href: '#paraquem' },
    { label: T('Pedir proposta', 'Request a proposal', 'Pedir propuesta'), href: '#contacto' },
    { label: T('Site principal', 'Main website', 'Sitio principal'), href: '/' },
  ] as NavItem[],
  hero: {
    eyebrow: T('nestminds Corporate', 'nestminds Corporate', 'nestminds Corporate'),
    h1: T(
      'Saúde mental para equipas e organizações',
      'Mental health for teams and organisations',
      'Salud mental para equipos y organizaciones',
    ),
    text: T(
      'Formação e soluções de bem-estar psicológico desenvolvidas por profissionais de psicologia, pensadas para as necessidades reais de cada organização.',
      'Training and psychological-wellbeing solutions developed by psychology professionals, designed around the real needs of each organisation.',
      'Formación y soluciones de bienestar psicológico desarrolladas por profesionales de la psicología, pensadas para las necesidades reales de cada organización.',
    ),
    ctaPrimary: { label: T('Pedir proposta', 'Request a proposal', 'Pedir propuesta'), href: '#contacto' },
    ctaSecondary: { label: T('Conhecer os serviços', 'See our services', 'Ver los servicios'), href: '#servicos' },
  },
  servicos: {
    title: T('Serviços', 'Services', 'Servicios'),
    items: [
      {
        icon: 'talk', img: 'workshops-training',
        title: T('Workshops e formação', 'Workshops & training', 'Talleres y formación'),
        text: T(
          'Gestão de stress, prevenção do burnout, inteligência emocional e comunicação.',
          'Stress management, burnout prevention, emotional intelligence and communication.',
          'Gestión del estrés, prevención del burnout, inteligencia emocional y comunicación.',
        ),
      },
      {
        icon: 'care', img: 'wellbeing',
        title: T('Wellbeing e saúde psicológica', 'Wellbeing & psychological health', 'Bienestar y salud psicológica'),
        text: T(
          'Iniciativas de sensibilização e programas de bem-estar para colaboradores.',
          'Awareness initiatives and wellbeing programmes for employees.',
          'Iniciativas de sensibilización y programas de bienestar para los colaboradores.',
        ),
      },
      {
        icon: 'brain', img: 'neurodiversity-inclusion',
        title: T('Neurodiversidade e inclusão', 'Neurodiversity & inclusion', 'Neurodiversidad e inclusión'),
        text: T(
          'Formação para compreender diferentes necessidades e promover ambientes mais inclusivos.',
          'Training to understand different needs and foster more inclusive environments.',
          'Formación para comprender diferentes necesidades y promover entornos más inclusivos.',
        ),
      },
      {
        icon: 'academy', img: 'tailored-programmes',
        title: T('Programas personalizados', 'Tailored programmes', 'Programas personalizados'),
        text: T(
          'Propostas ajustadas às necessidades e objetivos de cada organização.',
          'Proposals tailored to the needs and goals of each organisation.',
          'Propuestas ajustadas a las necesidades y objetivos de cada organización.',
        ),
      },
    ] as Card[],
  },
  paraQuem: {
    title: T('Para quem?', 'Who it’s for', '¿Para quién?'),
    items: [
      {
        icon: 'adult', img: 'employees',
        title: T('Colaboradores', 'Employees', 'Colaboradores'),
        text: T(
          'Apoio ao bem-estar psicológico e ferramentas práticas para o dia a dia.',
          'Support for psychological wellbeing and practical tools for everyday life.',
          'Apoyo al bienestar psicológico y herramientas prácticas para el día a día.',
        ),
      },
      {
        icon: 'focus', img: 'hr-leadership',
        title: T('RH e lideranças', 'HR & leadership', 'RR. HH. y liderazgo'),
        text: T(
          'Soluções para cuidar das equipas e promover uma cultura saudável.',
          'Solutions to care for teams and promote a healthy culture.',
          'Soluciones para cuidar de los equipos y promover una cultura saludable.',
        ),
      },
      {
        icon: 'globe', img: 'organisations-teams',
        title: T('Organizações e equipas', 'Organisations & teams', 'Organizaciones y equipos'),
        text: T(
          'Programas à medida da dimensão e dos objetivos de cada organização.',
          'Programmes tailored to the size and goals of each organisation.',
          'Programas a medida del tamaño y los objetivos de cada organización.',
        ),
      },
    ] as Card[],
  },
  quemSomos: {
    title: T('Quem somos', 'Who we are', 'Quiénes somos'),
    paras: [
      T(
        'A nestminds é um projeto criado por Inês Teixeira de Matos, Psicóloga e com experiência também no apoio psicológico em contexto corporativo.',
        'Nestminds is a project created by Inês Teixeira de Matos, a psychologist with experience also in psychological support in corporate settings.',
        'Nestminds es un proyecto creado por Inês Teixeira de Matos, psicóloga y con experiencia también en el apoyo psicológico en contexto corporativo.',
      ),
      T(
        'Aplicamos conhecimento psicológico ao contexto organizacional, com formação e programas pensados para as pessoas que fazem cada empresa.',
        'We apply psychological knowledge to the organisational context, with training and programmes designed for the people who make up each company.',
        'Aplicamos el conocimiento psicológico al contexto organizacional, con formación y programas pensados para las personas que forman cada empresa.',
      ),
    ] as Tri[],
  },
  contacto: {
    title: T('Vamos falar sobre a tua empresa?', 'Let’s talk about your company', '¿Hablamos de tu empresa?'),
    text: T(
      'Deixa os teus dados e o que procuras. Respondemos com uma proposta adaptada à tua organização.',
      'Leave your details and what you’re looking for. We’ll reply with a proposal tailored to your organisation.',
      'Déjanos tus datos y lo que buscas. Te responderemos con una propuesta adaptada a tu organización.',
    ),
    submit: T('Pedir proposta', 'Request a proposal', 'Pedir propuesta'),
    fields: [
      { kind: 'text', name: 'name', label: T('Nome', 'Name', 'Nombre'), required: true },
      { kind: 'text', name: 'company', label: T('Empresa', 'Company', 'Empresa'), required: true },
      { kind: 'email', name: 'email', label: T('E-mail profissional', 'Work email', 'Correo profesional'), required: true },
      {
        kind: 'select', name: 'interest', label: T('Interesse', 'Interest', 'Interés'), required: true,
        options: [
          { value: 'Workshops e formação', t: T('Workshops e formação', 'Workshops & training', 'Talleres y formación') },
          { value: 'Wellbeing', t: T('Wellbeing', 'Wellbeing', 'Bienestar') },
          { value: 'Neurodiversidade e inclusão', t: T('Neurodiversidade e inclusão', 'Neurodiversity & inclusion', 'Neurodiversidad e inclusión') },
          { value: 'Programa personalizado', t: T('Programa personalizado', 'Tailored programme', 'Programa personalizado') },
        ],
      },
      {
        kind: 'textarea', name: 'message', required: true,
        label: T(
          'Mensagem (objetivos, necessidades ou dimensão da equipa)',
          'Message (goals, needs or team size)',
          'Mensaje (objetivos, necesidades o tamaño del equipo)',
        ),
      },
    ] as FormField[],
  },
};

// ------------------------------------------------------------ INTERNATIONAL
export const international = {
  lang: 'en',
  meta: {
    title: T(
      'Consultas na tua língua em Lisboa e online · nestminds',
      'Therapy in English in Lisbon and Online · nestminds',
      'Terapia en español en Lisboa y online · nestminds',
    ),
    description: T(
      'Consultas em português, inglês, espanhol e italiano em Lumiar, Lisboa, ou online. Escolhe o idioma da consulta e pede uma marcação.',
      'Meet a psychologist in English in Lumiar, Lisbon, or online. Find out about appointments and choose the language you prefer.',
      'Consulta con un profesional de la psicología en español en Lumiar, Lisboa, o por videollamada. Elige el idioma de la consulta y solicita una cita.',
    ),
  },
  suffix: 'International',
  nav: [
    { label: T('Terapia', 'Therapy', 'Terapia'), href: '#therapy' },
    { label: T('Idiomas', 'Languages', 'Idiomas'), href: '#languages' },
    { label: T('Contacto', 'Contact', 'Contacto'), href: '#contact' },
    { label: T('Site principal', 'Main website', 'Sitio principal'), href: '/' },
  ] as NavItem[],
  hero: {
    eyebrow: T(
      'nestminds International · Lisboa e online',
      'nestminds International · Lisbon & online',
      'nestminds International · Lisboa y en línea',
    ),
    h1: T(
      'Consultas na tua língua, em Lisboa e online.',
      'Therapy in English in Lisbon and online',
      'Terapia en español en Lisboa y online',
    ),
    text: T(
      'Um espaço acolhedor para falares sobre o que te importa, na tua língua. Fazemos consultas em português, inglês, espanhol e italiano, presencialmente em Lisboa e online.',
      'Speak to a psychologist in English, whether you’ve just arrived in Lisbon or have lived here for years. Sessions are also available in Portuguese, Spanish and Italian.',
      'Habla con un profesional de la psicología en español, tanto si acabas de llegar a Lisboa como si llevas años aquí. También ofrecemos consultas en portugués, inglés e italiano.',
    ),
    ctaPrimary: { label: T('Pedir uma consulta', 'Request an appointment', 'Solicitar una cita'), href: '#contact' },
    ctaSecondary: { label: T('Ver os serviços', 'Explore our services', 'Ver los servicios'), href: '#therapy' },
  },
  support: {
    title: T('Como podemos ajudar', 'How we can support you', 'Cómo podemos ayudarte'),
    items: [
      {
        icon: 'brain', imgSmall: '/international-flip/neurodivergencia-600.webp', imgFull: '/international-flip/neurodivergencia.webp',
        title: T('Neurodivergência', 'Neurodivergence', 'Neurodivergencia'),
        text: T(
          'Avaliação e acompanhamento em PHDA e autismo, com uma equipa especializada.',
          'Assessment and support for ADHD and autism, with a specialised team.',
          'Evaluación y acompañamiento en TDAH y autismo, con un equipo especializado.',
        ),
      },
      {
        icon: 'adult', imgSmall: '/especialidades/adultos-500.webp', imgFull: '/especialidades/adultos.webp',
        title: T('Adultos', 'Adults', 'Adultos'),
        text: T(
          'Bem-estar emocional, ansiedade, stress, relações e transições de vida.',
          'Emotional wellbeing, anxiety, stress, relationships and life transitions.',
          'Bienestar emocional, ansiedad, estrés, relaciones y transiciones vitales.',
        ),
      },
      {
        icon: 'child', imgSmall: '/especialidades/adolescencia-500.webp', imgFull: '/especialidades/adolescencia.webp',
        title: T('Crianças e adolescentes', 'Children & adolescents', 'Niños y adolescentes'),
        text: T(
          'Desenvolvimento emocional, adaptação e apoio às famílias.',
          'Emotional development, adjustment and support for families.',
          'Desarrollo emocional, adaptación y apoyo a las familias.',
        ),
      },
      {
        icon: 'globe', imgSmall: '/international-flip/living-abroad-600.webp', imgFull: '/international-flip/living-abroad.webp',
        title: T('Viver no estrangeiro', 'Living abroad', 'Vivir en el extranjero'),
        text: T(
          'Adaptação, transições culturais, solidão e sentido de pertença.',
          'Adaptation, cultural transitions, loneliness and a sense of belonging.',
          'Adaptación, transiciones culturales, soledad y sentido de pertenencia.',
        ),
      },
    ] as Card[],
  },
  languages: {
    title: T(
      'Escolhe a tua língua · Presencial ou online',
      'Choose your language · In person or online',
      'Elige tu idioma · Presencial o en línea',
    ),
    text: T(
      'As sessões estão disponíveis em português, inglês, espanhol e italiano, presencialmente em Lisboa e online, consoante a disponibilidade e a possibilidade de prestar apoio no local do cliente.',
      'Sessions are available in Portuguese, English, Spanish and Italian, in person in Lisbon and online, subject to availability and to the possibility of providing care at the client’s location.',
      'Las sesiones están disponibles en portugués, inglés, español e italiano, presencialmente en Lisboa y en línea, según la disponibilidad y la posibilidad de ofrecer atención en el lugar del cliente.',
    ),
    items: ['English', 'Português', 'Español', 'Italiano'],
    modes: [
      {
        icon: 'pin',
        title: T('Presencial em Lisboa', 'In person in Lisbon', 'Presencial en Lisboa'),
        text: T('No nosso espaço, no Lumiar.', 'At our practice in Lumiar.', 'En nuestro espacio, en Lumiar.'),
      },
      {
        icon: 'laptop',
        title: T('Online', 'Online', 'En línea'),
        text: T(
          'Sessões por vídeo, sujeitas a elegibilidade por localização.',
          'Video sessions, subject to eligibility by location.',
          'Sesiones por vídeo, sujetas a elegibilidad según la ubicación.',
        ),
      },
    ] as Card[],
  },
  about: {
    title: T('Sobre a nestminds', 'About nestminds', 'Sobre nestminds'),
    paras: [
      T(
        'A nestminds é um projeto de psicologia criado pela Inês, que oferece acompanhamento psicológico e iniciativas de saúde mental para crianças, adolescentes e adultos.',
        'Nestminds is a psychology project created by Inês, offering psychological care and mental-health initiatives for children, adolescents and adults.',
        'Nestminds es un proyecto de psicología creado por Inês, que ofrece acompañamiento psicológico e iniciativas de salud mental para niños, adolescentes y adultos.',
      ),
      T(
        'Reunimos profissionais com competências complementares, com particular dedicação à neurodivergência e uma abordagem individualizada.',
        'We bring together professionals with complementary skills, with a particular dedication to neurodivergence and an individualised approach.',
        'Reunimos a profesionales con competencias complementarias, con especial dedicación a la neurodivergencia y un enfoque individualizado.',
      ),
    ] as Tri[],
  },
  contact: {
    title: T('Vamos encontrar o apoio certo para ti.', 'Let’s find the right support for you.', 'Encontremos el apoyo adecuado para ti.'),
    text: T(
      'Envia-nos uma mensagem e ajudamos-te a encontrar uma consulta na língua e no formato que melhor te servem.',
      'Send us a message and we’ll help you find an appointment in the language and format that suit you best.',
      'Envíanos un mensaje y te ayudaremos a encontrar una cita en el idioma y el formato que mejor se adapten a ti.',
    ),
    infoTitle: T('Informação', 'Information', 'Información'),
    herePrefix: T('Estamos no', 'We’re at', 'Estamos en'),
    hereSuffix: T(
      ', no Lumiar, Praça Rainha Dona Filipa 3, Lisboa.',
      ', in Lumiar, Praça Rainha Dona Filipa 3, Lisbon.',
      ', en Lumiar, Praça Rainha Dona Filipa 3, Lisboa.',
    ),
    whatsappLabel: T('WhatsApp', 'WhatsApp', 'WhatsApp'),
    phoneLabel: T('Telefone', 'Phone', 'Teléfono'),
    emailLabel: T('E-mail', 'Email', 'Correo'),
    onlineLabel: T('Consultas', 'Sessions', 'Consultas'),
    onlineValue: T('Mediante marcação e disponibilidade', 'By appointment, subject to availability', 'Mediante cita y disponibilidad'),
    mapsCta: T('Ver no Google Maps ↗', 'View on Google Maps ↗', 'Ver en Google Maps ↗'),
    sensitive: T(
      'Este é um pedido de contacto, não uma recolha de historial clínico. Por favor, não inclua dados de saúde sensíveis nesta mensagem.',
      'This is a contact request, not a clinical intake. Please don’t include sensitive health information in this message.',
      'Esto es una solicitud de contacto, no una recogida de historial clínico. Por favor, no incluyas datos de salud sensibles en este mensaje.',
    ),
    submit: T('Pedir uma consulta', 'Request an appointment', 'Pedir una cita'),
    fields: [
      { kind: 'text', name: 'name', label: T('Nome', 'Name', 'Nombre'), required: true },
      { kind: 'email', name: 'email', label: T('E-mail', 'Email', 'Correo electrónico'), required: true },
      {
        kind: 'select', name: 'language', label: T('Língua preferida', 'Preferred language', 'Idioma preferido'), required: true,
        options: [
          { value: 'Português', t: T('Português', 'Portuguese', 'Portugués') },
          { value: 'English', t: T('Inglês', 'English', 'Inglés') },
          { value: 'Español', t: T('Espanhol', 'Spanish', 'Español') },
          { value: 'Italiano', t: T('Italiano', 'Italian', 'Italiano') },
        ],
      },
      {
        kind: 'select', name: 'preference', label: T('Preferência de consulta', 'Appointment preference', 'Preferencia de cita'), required: true,
        options: [
          { value: 'Presencial em Lisboa', t: T('Presencial em Lisboa', 'In person in Lisbon', 'Presencial en Lisboa') },
          { value: 'Online', t: T('Online', 'Online', 'En línea') },
          { value: 'Indiferente', t: T('Indiferente', 'Either', 'Indistinto') },
        ],
      },
      { kind: 'textarea', name: 'message', label: T('Mensagem (opcional)', 'Message (optional)', 'Mensaje (opcional)') },
    ] as FormField[],
  },
};
