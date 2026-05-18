import { Building, Home, Landmark } from 'lucide-react';

export const categories = [
  { key: 'all', label: 'Todas', icon: Building },
  { key: 'apartment', label: 'Apartamentos', icon: Building },
  { key: 'house', label: 'Casas', icon: Home },
  { key: 'land', label: 'Terrenos', icon: Landmark },
];

export const properties = [
  {
    id: 1,
    title: 'Mansao Premium Lago Sul',
    category: 'house',
    location: 'Lago Sul, Brasilia',
    price: 'R$ 5.850.000',
    image:
      'https://images.unsplash.com/photo-1706855203772-c249b75fe016?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Magnifica residencia contemporanea no Lago Sul com vista privilegiada para o Lago Paranoa. Acabamentos de alto padrao, design arquitetonico exclusivo e amplos espacos integrados.',
    bedrooms: 5,
    bathrooms: 6,
    area: '680m2',
    garages: 4,
    images: [
      'https://images.unsplash.com/photo-1706855203772-c249b75fe016?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1600494448850-6013c64ba722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
  },
  {
    id: 2,
    title: 'Cobertura Vista Lago Paranoa',
    category: 'apartment',
    location: 'Asa Sul, Brasilia',
    price: 'R$ 3.450.000',
    image:
      'https://images.unsplash.com/photo-1564078516393-cf04bd966897?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Apartamento de alto padrao na Asa Sul com vista panoramica para o Lago Paranoa. Acabamento impecavel, localizacao privilegiada proximo ao Parque da Cidade.',
    bedrooms: 4,
    bathrooms: 4,
    area: '320m2',
    garages: 3,
    images: [
      'https://images.unsplash.com/photo-1564078516393-cf04bd966897?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1688646953306-5ec93eab8c06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1631889992085-85e6adc159fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
  },
  {
    id: 3,
    title: 'Residencia Arquitetonica Lago Norte',
    category: 'house',
    location: 'Lago Norte, Brasilia',
    price: 'R$ 7.200.000',
    image:
      'https://images.unsplash.com/photo-1706808849827-7366c098b317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Casa de arquitetura contemporanea assinada no Lago Norte, com projeto paisagistico exclusivo, tecnologia de automacao completa e vista deslumbrante para o lago.',
    bedrooms: 6,
    bathrooms: 7,
    area: '850m2',
    garages: 5,
    images: [
      'https://images.unsplash.com/photo-1706808849827-7366c098b317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1706808849777-96e0d7be3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1630699144035-c0f6311ec482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
  },
  {
    id: 4,
    title: 'Terreno Premium Park Way',
    category: 'land',
    location: 'Park Way, Brasilia',
    price: 'R$ 2.180.000',
    image:
      'https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Terreno plano e regular no Park Way, condominio fechado de alto padrao com infraestrutura completa, seguranca 24h e area de lazer.',
    area: '1.500m2',
    images: [
      'https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1706808849802-8f876ade0d1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
  },
  {
    id: 5,
    title: 'Penthouse Setor Sudoeste',
    category: 'apartment',
    location: 'Setor Sudoeste, Brasilia',
    price: 'R$ 4.250.000',
    image:
      'https://images.unsplash.com/photo-1628592102751-ba83b0314276?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Cobertura duplex no Setor Sudoeste com terraco privativo, piscina e vista 360 de Brasilia. Localizacao nobre e acabamentos de extremo luxo.',
    bedrooms: 4,
    bathrooms: 5,
    area: '420m2',
    garages: 4,
    images: [
      'https://images.unsplash.com/photo-1628592102751-ba83b0314276?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1704040686413-2c607dbd2f06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
  },
  {
    id: 6,
    title: 'Mansao Moderna Jardim Botanico',
    category: 'house',
    location: 'Jardim Botanico, Brasilia',
    price: 'R$ 6.800.000',
    image:
      'https://images.unsplash.com/photo-1706808849803-f61304e024ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Residencia de luxo no Jardim Botanico com design moderno, ampla area de lazer com piscina aquecida, spa e quadra de tenis.',
    bedrooms: 5,
    bathrooms: 6,
    area: '720m2',
    garages: 6,
    images: [
      'https://images.unsplash.com/photo-1706808849803-f61304e024ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1774685110718-c5b4fe026144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1611094016919-36b65678f3d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
  },
];

export const testimonials = [
  {
    name: 'Carlos Eduardo Almeida',
    role: 'Diplomata',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Experiencia excepcional. A equipe demonstrou profundo conhecimento do mercado de alto padrao em Brasilia.',
  },
  {
    name: 'Marina Costa',
    role: 'Procuradora Federal',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Atendimento personalizado e discreto. Encontrei a cobertura perfeita atraves da Urban Prime.',
  },
  {
    name: 'Roberto Andrade',
    role: 'Empresario',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Profissionalismo exemplar. A melhor imobiliaria de ultra luxo de Brasilia, sem duvida.',
  },
];

export const contactInfo = {
  phone: '(61) 3456-7890',
  mobile: '(61) 99999-9999',
  email: 'contato@urbanprime.com.br',
  address: 'SHIS QL 10, Conjunto 5, Casa 12',
  city: 'Lago Sul, Brasilia',
};
