// ==========================================================================
// Nest Minds — conteúdo da V1 (homepage + Corporate + International).
// Rascunhos do brief nestminds-instructions.md. Dados por confirmar ficam
// como TODO em settings.ts; nunca inventar contactos, credenciais ou preços.
// Editar aqui para iterar o conteúdo sem mexer na estrutura.
// ==========================================================================

export type NavItem = { label: string; href: string; newTab?: boolean };
export type Card = { icon: string; title: string; text: string };
export type FormField =
  | { kind: 'text' | 'email' | 'tel'; name: string; label: string; required?: boolean }
  | { kind: 'select'; name: string; label: string; required?: boolean; options: string[] }
  | { kind: 'textarea'; name: string; label: string; required?: boolean };

// --------------------------------------------------------------- HOMEPAGE
export const home = {
  lang: 'pt-PT',
  meta: {
    title: 'Nest Minds — Psicologia clínica em Lisboa e online',
    description:
      'Equipa de psicologia para crianças, adolescentes e adultos, presencial em Lisboa e online, com particular dedicação à neurodivergência. Marque uma consulta.',
  },
  nav: [
    { label: 'Sobre nós', href: '#sobre' },
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Corporate', href: '/corporate', newTab: true },
    { label: 'International', href: '/international', newTab: true },
    { label: 'Contacto', href: '#contacto' },
  ] as NavItem[],
  hero: {
    eyebrow: 'Psicologia clínica · Lisboa e online',
    h1: 'Psicologia para diferentes formas de sentir, pensar e viver.',
    text: 'A Nest Minds é uma equipa de profissionais de psicologia dedicada ao acompanhamento de crianças, adolescentes e adultos. Prestamos consultas presenciais em Lisboa e online, com particular foco na neurodivergência e no respeito pela individualidade de cada pessoa.',
    ctaPrimary: { label: 'Pedir uma consulta', href: '#contacto' },
    ctaSecondary: { label: 'Conhecer as especialidades', href: '#especialidades' },
  },
  sobre: {
    title: 'Sobre nós',
    paras: [
      'A Nest Minds nasce da vontade de criar uma equipa de saúde psicológica com um foco diferenciador na neurodivergência, sem perder de vista as necessidades de saúde mental de cada pessoa.',
      'O projeto pretende reunir profissionais com competências complementares, selecionados pela sua formação, experiência clínica e alinhamento com os princípios da Nest Minds. A ambição é oferecer um acompanhamento cuidado, individualizado e sustentado pelo trabalho em equipa.',
    ],
    founder: {
      title: 'Inês — Fundadora',
      // Biografia e fotografia a fornecer/validar pela Inês (não inventar).
      bioPending: 'Biografia por confirmar — a Inês fornece o texto final, a fotografia e as credenciais.',
      photoPending: true,
    },
  },
  especialidades: {
    title: 'Especialidades e serviços',
    intro:
      'A neurodivergência é uma área de especial dedicação da Nest Minds. Acompanhamos também crianças, adolescentes e adultos com outras necessidades de saúde psicológica, e desenvolvemos serviços para empresas e para a comunidade internacional.',
    // Os 5 primeiros são informativos; Corporate e International são links.
    cards: [
      { icon: 'focus', title: 'PHDA', text: 'Avaliação e acompanhamento psicológico, com foco na compreensão do funcionamento individual e nas necessidades do dia a dia.', featured: true },
      { icon: 'brain', title: 'Autismo', text: 'Avaliação e acompanhamento orientados para as necessidades, experiências e características individuais de cada pessoa.', featured: true },
      { icon: 'child', title: 'Adolescência', text: 'Acompanhamento psicológico dos desafios emocionais, escolares, sociais e familiares desta fase da vida.' },
      { icon: 'heart', title: 'Infância', text: 'Apoio ao desenvolvimento emocional e psicológico das crianças, em articulação com as famílias quando adequado.' },
      { icon: 'adult', title: 'Adultos', text: 'Acompanhamento psicológico de questões emocionais, relacionais, ansiedade, stress e momentos de mudança.' },
    ] as (Card & { featured?: boolean })[],
    linkCards: [
      { icon: 'talk', title: 'Corporate', text: 'Formação, workshops e programas de wellbeing e saúde psicológica para empresas e organizações.', href: '/corporate', cta: 'Saber mais' },
      { icon: 'globe', title: 'International', text: 'Consultas presenciais em Lisboa e online, em português, inglês, espanhol e italiano.', href: '/international', cta: 'Saber mais' },
    ],
  },
  contacto: {
    title: 'Vamos conversar.',
    text: 'Para marcar uma consulta ou esclarecer uma dúvida, envia-nos uma mensagem.',
    infoTitle: 'Informação',
    info: [
      { label: 'Consultas presenciais', value: 'Praça Rainha Dona Filipa, 3, Lumiar, Lisboa' },
      { label: 'Consultas online', value: 'Mediante marcação e disponibilidade' },
    ],
    sensitive: 'Este é um pedido de contacto, não uma recolha de historial clínico. Por favor, não inclua dados de saúde sensíveis nesta mensagem.',
    submit: 'Enviar mensagem',
    fields: [
      { kind: 'text', name: 'name', label: 'Nome', required: true },
      { kind: 'email', name: 'email', label: 'E-mail', required: true },
      { kind: 'tel', name: 'phone', label: 'Telefone (opcional)' },
      { kind: 'select', name: 'assunto', label: 'Assunto', required: true, options: ['Pedido de consulta', 'Informação sobre serviços', 'Outro assunto'] },
      { kind: 'textarea', name: 'message', label: 'Mensagem', required: true },
    ] as FormField[],
  },
};

// -------------------------------------------------------------- CORPORATE
export const corporate = {
  lang: 'pt-PT',
  meta: {
    title: 'Nest Minds Corporate — Saúde psicológica para empresas',
    description:
      'Formação, workshops e programas de bem-estar psicológico para empresas e organizações, por profissionais de psicologia. Peça uma proposta à medida.',
  },
  suffix: 'Corporate',
  nav: [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Para quem', href: '#paraquem' },
    { label: 'Pedir proposta', href: '#contacto' },
    { label: 'Site principal', href: '/' },
  ] as NavItem[],
  hero: {
    eyebrow: 'Nest Minds Corporate',
    h1: 'Saúde mental para equipas e organizações.',
    text: 'Formação e soluções de bem-estar psicológico desenvolvidas por profissionais de psicologia, pensadas para as necessidades reais de cada organização.',
    ctaPrimary: { label: 'Pedir proposta', href: '#contacto' },
    ctaSecondary: { label: 'Conhecer os serviços', href: '#servicos' },
  },
  servicos: {
    title: 'Serviços',
    items: [
      { icon: 'talk', title: 'Workshops e formação', text: 'Gestão de stress, prevenção do burnout, inteligência emocional e comunicação.' },
      { icon: 'care', title: 'Wellbeing e saúde psicológica', text: 'Iniciativas de sensibilização e programas de bem-estar para colaboradores.' },
      { icon: 'brain', title: 'Neurodiversidade e inclusão', text: 'Formação para compreender diferentes necessidades e promover ambientes mais inclusivos.' },
      { icon: 'academy', title: 'Programas personalizados', text: 'Propostas ajustadas às necessidades e objetivos de cada organização.' },
    ] as Card[],
  },
  paraQuem: {
    title: 'Para quem?',
    items: [
      { icon: 'adult', title: 'Colaboradores', text: 'Apoio ao bem-estar psicológico e ferramentas práticas para o dia a dia.' },
      { icon: 'focus', title: 'RH e lideranças', text: 'Soluções para cuidar das equipas e promover uma cultura saudável.' },
      { icon: 'globe', title: 'Organizações e equipas', text: 'Programas à medida da dimensão e dos objetivos de cada organização.' },
    ] as Card[],
  },
  quemSomos: {
    title: 'Quem somos',
    paras: [
      'A Nest Minds é um projeto de psicologia criado pela Inês, dedicado ao acompanhamento psicológico e a iniciativas de saúde psicológica.',
      'Aplicamos conhecimento psicológico ao contexto organizacional, com formação e programas pensados para as pessoas que fazem cada empresa.',
    ],
  },
  contacto: {
    title: 'Vamos falar sobre a tua empresa?',
    text: 'Deixa os teus dados e o que procuras. Respondemos com uma proposta adaptada à tua organização.',
    submit: 'Pedir proposta',
    fields: [
      { kind: 'text', name: 'name', label: 'Nome', required: true },
      { kind: 'text', name: 'company', label: 'Empresa', required: true },
      { kind: 'email', name: 'email', label: 'E-mail profissional', required: true },
      { kind: 'select', name: 'interest', label: 'Interesse', required: true, options: ['Workshops e formação', 'Wellbeing', 'Neurodiversidade e inclusão', 'Programa personalizado'] },
      { kind: 'textarea', name: 'message', label: 'Mensagem (objetivos, necessidades ou dimensão da equipa)', required: true },
    ] as FormField[],
  },
};

// ------------------------------------------------------------ INTERNATIONAL
export const international = {
  lang: 'en',
  meta: {
    title: 'Nest Minds International — Therapy in your own language, in Lisbon & online',
    description:
      'Psychological support in English, Portuguese, Spanish and Italian, in Lisbon and online. For expats and international residents in Portugal. Request an appointment.',
  },
  suffix: 'International',
  nav: [
    { label: 'Therapy', href: '#therapy' },
    { label: 'Languages', href: '#languages' },
    { label: 'Contact', href: '#contact' },
    { label: 'Main website', href: '/' },
  ] as NavItem[],
  hero: {
    eyebrow: 'Nest Minds International · Lisbon & online',
    h1: 'Psychological support in your own language.',
    text: 'Find a welcoming space to talk about what matters to you, whether you are living in Portugal, adapting to life abroad or simply looking for psychological support in a language you feel comfortable speaking.',
    ctaPrimary: { label: 'Request an appointment', href: '#contact' },
    ctaSecondary: { label: 'Explore our services', href: '#therapy' },
  },
  support: {
    title: 'How we can support you',
    items: [
      { icon: 'adult', title: 'Adults', text: 'Emotional wellbeing, anxiety, stress, relationships and life transitions.' },
      { icon: 'child', title: 'Children & adolescents', text: 'Emotional development, adjustment and support for families.' },
      { icon: 'globe', title: 'Living abroad', text: 'Adaptation, cultural transitions, loneliness and a sense of belonging.' },
    ] as Card[],
  },
  languages: {
    title: 'Choose your language · In person or online',
    text: 'Sessions are available in Portuguese, English, Español and Italiano — in person in Lisbon and online, subject to availability and to the possibility of providing care at the client’s location.',
    items: ['Português', 'English', 'Español', 'Italiano'],
    modes: [
      { icon: 'pin', title: 'In person — Lisbon', text: 'At our practice in Lumiar.' },
      { icon: 'laptop', title: 'Online', text: 'Video sessions, subject to eligibility by location.' },
    ] as Card[],
  },
  about: {
    title: 'About Nest Minds',
    paras: [
      'Nest Minds is a psychology project created by Inês, offering psychological care and mental-health initiatives for children, adolescents and adults.',
      'We bring together professionals with complementary skills, with a particular dedication to neurodivergence and an individualised approach.',
    ],
  },
  contact: {
    title: 'Let’s find the right support for you.',
    text: 'Send us a message and we’ll help you find an appointment in the language and format that suit you best.',
    infoTitle: 'Information',
    info: [
      { label: 'In person', value: 'Praça Rainha Dona Filipa, 3, Lumiar, Lisbon' },
      { label: 'Online', value: 'By appointment, subject to availability' },
    ],
    sensitive: 'This is a request for contact, not a clinical intake. Please do not include sensitive health information in this message.',
    submit: 'Request an appointment',
    fields: [
      { kind: 'text', name: 'name', label: 'Name', required: true },
      { kind: 'email', name: 'email', label: 'Email', required: true },
      { kind: 'select', name: 'language', label: 'Preferred language', required: true, options: ['English', 'Português', 'Español', 'Italiano'] },
      { kind: 'select', name: 'preference', label: 'Appointment preference', required: true, options: ['In person — Lisbon', 'Online', 'Either'] },
      { kind: 'textarea', name: 'message', label: 'Message', required: true },
    ] as FormField[],
  },
};
