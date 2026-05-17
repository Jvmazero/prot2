export interface EbookBenefit {
  title: string;
  description: string;
}

export interface EbookChapter {
  number: string;
  title: string;
}

export interface Ebook {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  coverUrl: string;
  pages: number;
  format: string;
  benefits: EbookBenefit[];
  chapters: EbookChapter[];
  forWho: string[];
}

// SINGLE PRODUCT — the only ebook being sold on the site
export const EBOOK: Ebook = {
  id: 'eb-1',
  title: 'Ansiedade Sob Controle',
  subtitle: 'Um guia prático para reconquistar sua paz interior',
  shortDescription:
  'O guia completo, baseado na prática clínica, para entender, acolher e transformar sua relação com a ansiedade.',
  longDescription:
  'Mais do que um livro, este é um manual de reconexão com você mesma. Reuni aqui as ferramentas mais eficazes que aplico há anos no consultório, organizadas em um percurso claro, acolhedor e profundamente humano. Cada capítulo te conduz, com exercícios práticos, a um lugar de mais clareza, presença e autocompaixão.',
  price: 47.9,
  originalPrice: 89.9,
  coverUrl:
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1200',
  pages: 124,
  format: 'PDF Digital',
  benefits: [
  {
    title: 'Entenda a raiz da sua ansiedade',
    description:
    'Compreenda os mecanismos emocionais e físicos por trás dos sintomas que você sente.'
  },
  {
    title: 'Exercícios práticos diários',
    description:
    'Mais de 30 técnicas simples para acalmar a mente nos momentos de crise.'
  },
  {
    title: 'Reconstrua sua rotina',
    description:
    'Crie uma rotina sustentável que apoia seu bem-estar emocional a longo prazo.'
  },
  {
    title: 'Ferramentas de autoconhecimento',
    description:
    'Reflexões guiadas para identificar gatilhos e padrões de pensamento.'
  }],

  chapters: [
  { number: '01', title: 'Entendendo o que é a ansiedade' },
  { number: '02', title: 'Identificando seus gatilhos pessoais' },
  { number: '03', title: 'Técnicas de regulação emocional' },
  { number: '04', title: 'Reestruturação dos pensamentos' },
  { number: '05', title: 'Construindo uma rotina de cuidado' },
  { number: '06', title: 'Mantendo o equilíbrio a longo prazo' }],

  forWho: [
  'Mulheres que sentem o peso da ansiedade no dia a dia',
  'Quem busca ferramentas práticas baseadas em psicologia',
  'Pessoas que querem iniciar uma jornada de autoconhecimento',
  'Quem deseja complementar seu processo terapêutico']

};

export const TESTIMONIALS = [
{
  id: 1,
  name: 'Mariana S.',
  text: 'Este e-book mudou minha forma de lidar com as crises. A leitura é acolhedora, parece que ela está conversando com a gente na terapia. Recomendo muito!'
},
{
  id: 2,
  name: 'Camila R.',
  text: 'Comprei e aplico os exercícios todos os dias. É um conteúdo denso, mas explicado de uma forma tão simples e empática. Fez toda a diferença na minha rotina.'
},
{
  id: 3,
  name: 'Juliana M.',
  text: 'Material impecável. Dá para sentir o cuidado e o profissionalismo em cada página. Me ajudou a enxergar minha ansiedade de uma forma completamente nova.'
}];


export const FAQS = [
{
  question: 'Como recebo o e-book após a compra?',
  answer:
  'Assim que o pagamento for confirmado, você receberá um e-mail com o link para baixar o e-book em formato PDF. Você pode ler no celular, tablet ou computador.'
},
{
  question: 'Quais são as formas de pagamento?',
  answer:
  'Aceitamos Pix (aprovação imediata), Cartão de Crédito em até 12x e Boleto Bancário (pode levar até 3 dias úteis para compensar).'
},
{
  question: 'E se eu não gostar do material?',
  answer:
  'Você tem garantia incondicional de 7 dias. Se achar que o conteúdo não é para você, basta enviar um e-mail e devolvemos 100% do seu dinheiro, sem burocracia.'
},
{
  question: 'Posso imprimir o e-book?',
  answer:
  'Sim! O arquivo é liberado para impressão caso você prefira ler no papel e fazer suas anotações fisicamente.'
},
{
  question: 'O e-book substitui a terapia?',
  answer:
  'Não. Este material é psicoeducativo e oferece ferramentas e reflexões valiosas, mas não substitui o acompanhamento psicológico individualizado.'
}];