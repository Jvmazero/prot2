export const CONFIG = {
  // PLACEHOLDERS - User can change these easily
  WHATSAPP_NUMBER: '5511900000000', // Format: CountryCode + AreaCode + Number
  DOMAIN: 'agoracomecepordentro.com.br',
  BRAND_NAME: 'Agora, comece por dentro',
  BRAND_TAGLINE: 'Psicologia para reconectar você com você',
  LOGO_TEXT: 'Agora, comece por dentro',
  LOGO_INITIALS: 'A.', // Used in the small badge

  // External sales page URL (Hotmart, Eduzz, Kiwify, etc.)
  // Replace this with your actual checkout link
  EXTERNAL_SALES_URL: 'https://pay.suaplataforma.com.br/seu-link-de-venda',

  // The two psychologists (co-founders, co-authors)
  PSYCHOLOGISTS: [
  {
    name: 'Psicóloga 01',
    crp: 'CRP 00/00001',
    photoUrl:
    'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800',
    bio: 'Psicóloga clínica com foco em ansiedade e autoconhecimento. Acredita em um cuidado humano, empático e baseado em evidências.'
  },
  {
    name: 'Psicóloga 02',
    crp: 'CRP 00/00002',
    photoUrl:
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800',
    bio: 'Psicóloga especialista em saúde mental e desenvolvimento pessoal. Une teoria e prática para entregar conteúdos transformadores.'
  }],


  // WhatsApp Message Template
  getWhatsAppLink: (message: string) =>
  `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
};