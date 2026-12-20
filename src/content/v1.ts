// ==========================================================================
// nestminds · conteúdo da V1 (homepage + Corporate + International).
// Trilingue: PT (base) + EN + ES, via helper T() (ver lib/i18n.ts).
// Dados por confirmar ficam em settings.ts; nunca inventar contactos,
// credenciais ou preços. Editar aqui para iterar o conteúdo.
// ==========================================================================

import { T, type Tri } from '../lib/i18n';

export type NavItem = { label: Tri; href: string; newTab?: boolean };
export type Card = { icon: string; title: Tri; text: Tri; featured?: boolean };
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
      'Acompanhamos crianças, adolescentes, adultos e casais em situações de ansiedade, mudança ou dificuldades nas relações. Dedicamos especial atenção à PHDA e ao autismo.',
      'We support children, teenagers, adults and couples through change, anxiety and relationship difficulties. Our team has a particular focus on ADHD and autism.',
      'Acompañamos a niños, adolescentes, adultos y parejas en momentos de cambio, ansiedad o dificultades en sus relaciones. Prestamos especial atención al TDAH y al autismo.',
    ),
    ctaPrimary: { label: T('Pedir uma consulta', 'Request an appointment', 'Solicitar una cita'), href: '#contacto' },
    ctaSecondary: { label: T('Ver áreas de apoio', 'Explore our services', 'Ver áreas de apoyo'), href: '#especialidades' },
  },
  sobre: {
    title: T('Sobre nós', 'About us', 'Sobre nosotros'),
    paras: [
      T(
        'A nestminds nasceu da vontade de construir um projeto de psicologia que reconhece e valoriza a diversidade humana, respeitando as diferentes formas de pensar, sentir, comunicar e experienciar o mundo.',
        'Nestminds was born from the wish to build a psychology project that recognises and values human diversity, respecting the different ways of thinking, feeling, communicating and experiencing the world.',
        'Nestminds nació de la voluntad de construir un proyecto de psicología que reconoce y valora la diversidad humana, respetando las diferentes formas de pensar, sentir, comunicar y experimentar el mundo.',
      ),
      T(
        'Com origem na experiência clínica da sua fundadora, Inês, na área da neurodivergência, o projeto surge da ambição de reunir profissionais que partilham uma visão comum da psicologia: uma prática sustentada pelo conhecimento científico, pela relação terapêutica e pelo respeito pela individualidade de cada pessoa.',
        'Rooted in the clinical experience of its founder, Inês, in the field of neurodivergence, the project grew from the ambition to bring together professionals who share a common vision of psychology: a practice grounded in scientific knowledge, in the therapeutic relationship and in respect for each person’s individuality.',
        'Con origen en la experiencia clínica de su fundadora, Inês, en el ámbito de la neurodivergencia, el proyecto surge de la ambición de reunir a profesionales que comparten una visión común de la psicología: una práctica sustentada en el conocimiento científico, en la relación terapéutica y en el respeto por la individualidad de cada persona.',
      ),
      T(
        'A neurodivergência é um dos pilares da nossa identidade clínica, mas o nosso trabalho não se esgota nesta área. Acompanhamos crianças, adolescentes e adultos perante diferentes desafios emocionais, relacionais e de desenvolvimento, ao longo das várias etapas da vida.',
        'Neurodivergence is one of the pillars of our clinical identity, but our work does not end there. We support children, adolescents and adults facing different emotional, relational and developmental challenges, across the various stages of life.',
        'La neurodivergencia es uno de los pilares de nuestra identidad clínica, pero nuestro trabajo no se limita a esta área. Acompañamos a niños, adolescentes y adultos ante distintos desafíos emocionales, relacionales y del desarrollo, a lo largo de las diferentes etapas de la vida.',
      ),
      T(
        'Selecionamos cuidadosamente os nossos profissionais, valorizando a sua formação, experiência clínica, competências complementares e compromisso com uma prática ética, humana e atualizada.',
        'We carefully select our professionals, valuing their training, clinical experience, complementary skills and commitment to an ethical, humane and up-to-date practice.',
        'Seleccionamos cuidadosamente a nuestros profesionales, valorando su formación, experiencia clínica, competencias complementarias y compromiso con una práctica ética, humana y actualizada.',
      ),
    ] as Tri[],
    // Frase-manifesto destacada (laranja).
    manifesto: T(
      'Na nestminds, não procuramos que todas as pessoas se adaptem à mesma forma de viver. Procuramos compreender cada pessoa e ajudá-la a encontrar caminhos que façam sentido para si.',
      'At nestminds, we don’t expect everyone to adapt to the same way of living. We seek to understand each person and help them find paths that make sense for them.',
      'En nestminds, no buscamos que todas las personas se adapten a la misma forma de vivir. Buscamos comprender a cada persona y ayudarla a encontrar caminos que tengan sentido para ella.',
    ),
    founder: {
      // Legenda com o nome como ligação ao LinkedIn (item ajustado por António).
      captionPrefix: T('Dra. ', 'Dr ', 'Dra. '),
      name: 'Inês Matos',
      captionSuffix: T(', a nossa fundadora.', ', our founder.', ', nuestra fundadora.'),
      linkedin: 'https://www.linkedin.com/in/inesmatospe/',
    },
  },
  especialidades: {
    title: T('Especialidades e serviços', 'Specialties & services', 'Especialidades y servicios'),
    intro: T(
      'A neurodivergência é uma área de especial dedicação da nestminds. Acompanhamos também crianças, adolescentes e adultos com outras necessidades de saúde psicológica, e desenvolvemos serviços para empresas e para a comunidade internacional.',
      'Neurodivergence is an area of special dedication at nestminds. We also support children, adolescents and adults with other psychological-health needs, and we develop services for companies and for the international community.',
      'La neurodivergencia es un área de especial dedicación en nestminds. También acompañamos a niños, adolescentes y adultos con otras necesidades de salud psicológica, y desarrollamos servicios para empresas y para la comunidad internacional.',
    ),
    // Ordem pedida: PHDA, Autismo, Infância, Adolescência, Adultos, Envelhecimento, Terapia de casal.
    cards: [
      {
        icon: 'focus', featured: true,
        title: T('PHDA', 'ADHD', 'TDAH'),
        text: T(
          'Avaliação e acompanhamento psicológico, com foco na compreensão do funcionamento individual e nas necessidades do dia a dia.',
          'Assessment and psychological support, focused on understanding individual functioning and everyday needs.',
          'Evaluación y acompañamiento psicológico, centrados en comprender el funcionamiento individual y las necesidades del día a día.',
        ),
      },
      {
        icon: 'brain', featured: true,
        title: T('Autismo', 'Autism', 'Autismo'),
        text: T(
          'Avaliação e acompanhamento orientados para as necessidades, experiências e características individuais de cada pessoa.',
          'Assessment and support oriented to each person’s individual needs, experiences and characteristics.',
          'Evaluación y acompañamiento orientados a las necesidades, experiencias y características individuales de cada persona.',
        ),
      },
      {
        icon: 'child',
        title: T('Infância', 'Childhood', 'Infancia'),
        text: T(
          'Apoio ao desenvolvimento emocional e psicológico das crianças, em articulação com as famílias quando adequado.',
          'Support for children’s emotional and psychological development, working with families when appropriate.',
          'Apoyo al desarrollo emocional y psicológico de los niños, en coordinación con las familias cuando es adecuado.',
        ),
      },
      {
        icon: 'academy',
        title: T('Adolescência', 'Adolescence', 'Adolescencia'),
        text: T(
          'Acompanhamento psicológico dos desafios emocionais, escolares, sociais e familiares desta fase da vida.',
          'Psychological support for the emotional, academic, social and family challenges of this stage of life.',
          'Acompañamiento psicológico de los desafíos emocionales, escolares, sociales y familiares de esta etapa de la vida.',
        ),
      },
      {
        icon: 'adult',
        title: T('Adultos', 'Adults', 'Adultos'),
        text: T(
          'Acompanhamento psicológico de questões emocionais, relacionais, ansiedade, stress e momentos de mudança.',
          'Psychological support for emotional and relational concerns, anxiety, stress and moments of change.',
          'Acompañamiento psicológico de cuestiones emocionales, relacionales, ansiedad, estrés y momentos de cambio.',
        ),
      },
      {
        icon: 'ageing',
        title: T('Envelhecimento', 'Ageing', 'Envejecimiento'),
        text: T(
          'Acompanhamento psicológico na terceira idade, apoiando a adaptação às mudanças desta fase e a qualidade de vida.',
          'Psychological support in later life, helping people adapt to the changes of this stage and sustain quality of life.',
          'Acompañamiento psicológico en la tercera edad, apoyando la adaptación a los cambios de esta etapa y la calidad de vida.',
        ),
      },
      {
        icon: 'couple',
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
        icon: 'talk', href: '/corporate',
        title: T('Corporate', 'Corporate', 'Corporate'),
        text: T(
          'Formação, workshops e programas de wellbeing e saúde psicológica para empresas e organizações.',
          'Training, workshops and wellbeing and psychological-health programmes for companies and organisations.',
          'Formación, talleres y programas de bienestar y salud psicológica para empresas y organizaciones.',
        ),
        cta: T('Saber mais', 'Learn more', 'Saber más'),
      },
      {
        icon: 'globe', href: '/international',
        title: T('International', 'International', 'International'),
        text: T(
          'Consultas presenciais em Lisboa e online, em português, inglês, espanhol e italiano.',
          'In-person sessions in Lisbon and online, in Portuguese, English, Spanish and Italian.',
          'Consultas presenciales en Lisboa y en línea, en portugués, inglés, español e italiano.',
        ),
        cta: T('Saber mais', 'Learn more', 'Saber más'),
      },
    ],
  },
  contacto: {
    title: T('Vamos conversar.', 'Let’s talk.', 'Hablemos.'),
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
    onlineLabel: T('Consultas online', 'Online sessions', 'Consultas en línea'),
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
      'Saúde mental para equipas e organizações.',
      'Mental health for teams and organisations.',
      'Salud mental para equipos y organizaciones.',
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
        icon: 'talk',
        title: T('Workshops e formação', 'Workshops & training', 'Talleres y formación'),
        text: T(
          'Gestão de stress, prevenção do burnout, inteligência emocional e comunicação.',
          'Stress management, burnout prevention, emotional intelligence and communication.',
          'Gestión del estrés, prevención del burnout, inteligencia emocional y comunicación.',
        ),
      },
      {
        icon: 'care',
        title: T('Wellbeing e saúde psicológica', 'Wellbeing & psychological health', 'Bienestar y salud psicológica'),
        text: T(
          'Iniciativas de sensibilização e programas de bem-estar para colaboradores.',
          'Awareness initiatives and wellbeing programmes for employees.',
          'Iniciativas de sensibilización y programas de bienestar para los colaboradores.',
        ),
      },
      {
        icon: 'brain',
        title: T('Neurodiversidade e inclusão', 'Neurodiversity & inclusion', 'Neurodiversidad e inclusión'),
        text: T(
          'Formação para compreender diferentes necessidades e promover ambientes mais inclusivos.',
          'Training to understand different needs and foster more inclusive environments.',
          'Formación para comprender diferentes necesidades y promover entornos más inclusivos.',
        ),
      },
      {
        icon: 'academy',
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
        icon: 'adult',
        title: T('Colaboradores', 'Employees', 'Colaboradores'),
        text: T(
          'Apoio ao bem-estar psicológico e ferramentas práticas para o dia a dia.',
          'Support for psychological wellbeing and practical tools for everyday life.',
          'Apoyo al bienestar psicológico y herramientas prácticas para el día a día.',
        ),
      },
      {
        icon: 'focus',
        title: T('RH e lideranças', 'HR & leadership', 'RR. HH. y liderazgo'),
        text: T(
          'Soluções para cuidar das equipas e promover uma cultura saudável.',
          'Solutions to care for teams and promote a healthy culture.',
          'Soluciones para cuidar de los equipos y promover una cultura saludable.',
        ),
      },
      {
        icon: 'globe',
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
        'A nestminds é um projeto de psicologia criado pela Inês, dedicado ao acompanhamento psicológico e a iniciativas de saúde psicológica.',
        'Nestminds is a psychology project created by Inês, dedicated to psychological care and mental-health initiatives.',
        'Nestminds es un proyecto de psicología creado por Inês, dedicado al acompañamiento psicológico y a iniciativas de salud psicológica.',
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
        icon: 'adult',
        title: T('Adultos', 'Adults', 'Adultos'),
        text: T(
          'Bem-estar emocional, ansiedade, stress, relações e transições de vida.',
          'Emotional wellbeing, anxiety, stress, relationships and life transitions.',
          'Bienestar emocional, ansiedad, estrés, relaciones y transiciones vitales.',
        ),
      },
      {
        icon: 'child',
        title: T('Crianças e adolescentes', 'Children & adolescents', 'Niños y adolescentes'),
        text: T(
          'Desenvolvimento emocional, adaptação e apoio às famílias.',
          'Emotional development, adjustment and support for families.',
          'Desarrollo emocional, adaptación y apoyo a las familias.',
        ),
      },
      {
        icon: 'globe',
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
    onlineLabel: T('Online', 'Online', 'En línea'),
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
