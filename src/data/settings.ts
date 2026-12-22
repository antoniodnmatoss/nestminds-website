// ==========================================================================
// Nest Minds — configuração central. Dados por confirmar = TODO_VERIFY.
// Nunca inventar morada, contactos, NIPC, ERS, preços ou profissionais.
// A equipa preenche e valida (ver content-approval-checklist.md).
// ==========================================================================

export const TODO = 'TODO_VERIFY';

export const settings = {
  brand: 'nestminds',
  legalEntity: 'PsiNest, Lda.',
  siteUrl: 'https://nestminds-website.vercel.app', // → https://nestminds.pt quando ativar

  // --- Contactos ---
  email: 'geral@nestminds.pt',            // confirmado pelo utilizador
  // Telefone: confirmado pelo utilizador = mesmo número do WhatsApp.
  phone: '+351 917 985 234',
  phoneTel: 'tel:+351917985234',
  // WhatsApp: confirmado pelo utilizador = mesmo número do nestspaces.
  whatsapp: '351917985234',
  whatsappDisplay: '+351 917 985 234',
  whatsappUrl: 'https://wa.me/351917985234',
  // Link para o site do nestspaces (a NestMinds funciona no espaço nestspaces).
  nestspacesUrl: 'https://nestspaces.pt',
  // Preço único de consulta (item 20 da revisão). Confirmado por António.
  price: '70 €',
  // Livro de Reclamações Eletrónico (ERS) — obrigatório no rodapé.
  livroReclamacoesUrl: 'https://www.livroreclamacoes.pt/Inicio/',
  address: {
    // Confirmado pelo utilizador: mesma morada do nestspaces.
    line: 'Praça Rainha Dona Filipa 3',
    area: 'Lumiar',
    city: 'Lisboa',
    note: 'junto ao metro',
    mapsUrl: 'https://maps.google.com/maps?q=Pra%C3%A7a+Rainha+Dona+Filipa+3,+Lumiar,+Lisboa',
  },
  hours: TODO,

  // --- Formulários ---
  // Web3Forms: colar a access key quando existir; enquanto for null, o
  // formulário mostra-se mas o envio real fica assinalado como pendente.
  web3formsKey: 'b7f747ca-f752-4c95-8323-4785d51d914e' as string | null,

  // --- Medição (GA4 + Google Ads) ---
  // Colar aqui o ID da propriedade GA4 do nestminds (formato G-XXXXXXXXXX).
  // Enquanto for null, NENHUM script de analytics é carregado e o banner de
  // cookies não aparece — o site comporta-se exatamente como hoje.
  // Mesmo padrão do web3formsKey: a chave entra quando existir.
  ga4Id: 'G-37P4GGVBBS' as string | null,

  // --- Dados legais (POR CONFIRMAR) ---
  nipc: TODO,
  ersNumber: TODO,

  // Pré-lançamento: noindex global até revisão clínica + domínio nestminds.pt.
  // Pôr a false no lançamento real para permitir indexação.
  preLaunchNoindex: false,

  // --- Feature flags: só ligar quando houver conteúdo/validação real ---
  flags: {
    booking: false,          // integração de marcações real
    teamPublished: false,    // perfis de psicólogos validados
    pricesPublic: false,     // preços B2B visíveis (default: "Pedir proposta")
    resources: false,        // secção de artigos
  },

  social: {
    instagram: TODO,
    linkedin: TODO,
  },
};
