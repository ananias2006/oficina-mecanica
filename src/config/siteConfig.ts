export type ServiceId =
  | 'mecanica-geral'
  | 'manutencao-preventiva'
  | 'manutencao-corretiva'
  | 'diagnostico-automotivo';

export interface ServiceItem {
  id: ServiceId;
  title: string;
  description: string;
}

export interface DifferentialItem {
  id: 'qualidade' | 'especializado' | 'agilidade' | 'boas-maos';
  labelTop: string;
  labelBottom: string;
}

export interface TestimonialExample {
  id: string;
  initials: string;
  quote: string;
  label: string;
  sublabel: string;
}

export interface NavLinkItem {
  id: 'inicio' | 'sobre' | 'servicos' | 'depoimentos' | 'contato';
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  companyName: 'GARIMPO OFICINA MECÂNICA',
  shortName: 'Garimpo',
  foundedYear: 1994,
  tagline: 'Qualidade e confiança em cada detalhe.',
  contact: {
    // Número oficial informado pelo cliente: 43 84456269
    whatsappDigits: '554384456269',
    phoneDisplay: '(43) 8445-6269',
    // Campos preparados para inserção dos dados reais da oficina
    locationDisplay: 'Endereço completo a definir',
    locationMapUrl: '',
    instagramDisplay: 'Instagram oficial a definir',
    instagramUrl: '',
  },
  assets: {
    logo: '/assets/garimpo/logo-garimpo.png',
    heroWorkshop: '/assets/garimpo/hero-workshop.png',
    aboutMechanic: '/assets/garimpo/about-mechanic.png',
    ctaSilhouette: '/assets/garimpo/cta-silhouette.png',
  },
  navLinks: [
    { id: 'inicio', label: 'Início', href: '#inicio' },
    { id: 'sobre', label: 'Sobre Nós', href: '#sobre' },
    { id: 'servicos', label: 'Serviços', href: '#servicos' },
    { id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' },
    { id: 'contato', label: 'Contato', href: '#contato' },
  ] as NavLinkItem[],
  services: [
    {
      id: 'mecanica-geral',
      title: 'Mecânica Geral',
      description: 'Manutenção e reparação mecânica de veículos.',
    },
    {
      id: 'manutencao-preventiva',
      title: 'Manutenção Preventiva',
      description: 'Cuidados para preservar o funcionamento e a vida útil do veículo.',
    },
    {
      id: 'manutencao-corretiva',
      title: 'Manutenção Corretiva',
      description: 'Identificação e reparação de problemas mecânicos.',
    },
    {
      id: 'diagnostico-automotivo',
      title: 'Diagnóstico Automotivo',
      description: 'Análise técnica utilizando scanner automotivo e osciloscópio.',
    },
  ] as ServiceItem[],
  differentials: [
    {
      id: 'qualidade',
      labelTop: 'Qualidade',
      labelBottom: 'Garantida',
    },
    {
      id: 'especializado',
      labelTop: 'Atendimento',
      labelBottom: 'Especializado',
    },
    {
      id: 'agilidade',
      labelTop: 'Agilidade',
      labelBottom: 'no Atendimento',
    },
    {
      id: 'boas-maos',
      labelTop: 'Seu Carro em',
      labelBottom: 'Boas Mãos',
    },
  ] as DifferentialItem[],
  testimonialExamples: [
    {
      id: 'exemplo-1',
      initials: 'EX 01',
      quote:
        'Texto demonstrativo de avaliação: espaço reservado para depoimento real de cliente sobre atendimento e qualidade.',
      label: 'Exemplo Demonstrativo 1',
      sublabel: 'Aguardando avaliação real',
    },
    {
      id: 'exemplo-2',
      initials: 'EX 02',
      quote:
        'Texto demonstrativo de avaliação: espaço reservado para relato real sobre manutenção preventiva e transparência.',
      label: 'Exemplo Demonstrativo 2',
      sublabel: 'Aguardando avaliação real',
    },
    {
      id: 'exemplo-3',
      initials: 'EX 03',
      quote:
        'Texto demonstrativo de avaliação: espaço reservado para opinião real de cliente após diagnóstico e entrega do veículo.',
      label: 'Exemplo Demonstrativo 3',
      sublabel: 'Aguardando avaliação real',
    },
  ] as TestimonialExample[],
} as const;
