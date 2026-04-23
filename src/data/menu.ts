import type { Product } from '../types';

// ─────────────────────────────────────────────
// MENU DATA — Alesha Food
// Pucallpa, Perú
//
// Imágenes: /images/products/<slug>.webp
// Todas las rutas son públicas (carpeta public/).
// Vite sirve public/ en la raíz: NO usar import().
// Si el archivo no existe, ProductCard muestra placeholder.
// ─────────────────────────────────────────────

// Base pública de imágenes de productos
const IMG = '/images/products';

export const menuProducts: Product[] = [

  // ═══════════════════════════════════════════
  // COMIDAS
  // ═══════════════════════════════════════════
  {
    id: 'comida-001',
    name: 'Tequeños Clásicos',
    price: 12.0,
    category: 'comidas',
    description: 'Crujientes tequeños rellenos de queso derretido. 12 unidades.',
    tag: 'Popular',
    image: `${IMG}/tequenos-clasicos.webp`,
  },
  {
    id: 'comida-002',
    name: 'Tequeños Amazónicos',
    price: 16.0,
    category: 'comidas',
    description: 'Tequeños con sabor amazónico único. 10 unidades.',
    tag: 'Amazónico',
    image: `${IMG}/tequenos-amazonicos.webp`,
  },
  {
    id: 'comida-003',
    name: 'Tequeños 2 Sabores',
    price: 17.0,
    category: 'comidas',
    description: 'La mejor combinación: clásico y amazónico en un solo pedido.',
    image: `${IMG}/tequenos-2-sabores.webp`,
  },
  {
    id: 'comida-004',
    name: 'Broster',
    price: 12.0,
    category: 'comidas',
    description: 'Pollo broster crujiente por fuera, jugoso por dentro.',
    tag: 'Popular',
    image:`${IMG}/broaster.webp`,
  },
  {
    id: 'comida-005',
    name: 'Salchipapa Clásica',
    price: 10.0,
    category: 'comidas',
    description: 'Papas fritas doradas con salchicha y salsas a elección.',
    image: `${IMG}/salchipapa-clasica.webp`,
  },
  {
    id: 'comida-006',
    name: 'Salchipapa Especial',
    price: 15.0,
    category: 'comidas',
    description: 'Salchipapa premium con ingredientes especiales y salsas gourmet.',
    image: `${IMG}/salchipapa-especial.webp`,
  },
  {
    id: 'comida-007',
    name: 'SalchiBroster',
    price: 15.0,
    category: 'comidas',
    description: 'La fusión perfecta: broster + salchipapa en un combo irresistible.',
    tag: 'Popular',
    image: `${IMG}/salchicha-especial.webp`,
  },
  {
    id: 'comida-008',
    name: 'Cecina con Patacones',
    price: 15.0,
    category: 'comidas',
    description: 'Cecina ahumada amazónica acompañada de patacones crujientes.',
    tag: 'Amazónico',
    image: `${IMG}/patacones-con-cecina.webp`,
  },

  // ═══════════════════════════════════════════
  // GUARNICIONES
  // ═══════════════════════════════════════════
  {
    id: 'guarn-001',
    name: 'Papas Fritas',
    price: 6.0,
    category: 'guarniciones',
    description: 'Papas fritas doradas y crujientes.',
    image: `${IMG}/papas-fritas.webp`,
  },
  {
    id: 'guarn-002',
    name: 'Plátano Frito',
    price: 6.0,
    category: 'guarniciones',
    description: 'Plátano verde frito, perfecto acompañante.',
    image: `${IMG}/platano-frito.webp`,
  },
  {
    id: 'guarn-003',
    name: 'Maduro Frito',
    price: 7.0,
    category: 'guarniciones',
    description: 'Plátano maduro frito, dulce y delicioso.',
    image: `${IMG}/maduro-frito.webp`,
  },
  {
    id: 'guarn-004',
    name: 'Patacones',
    price: 7.0,
    category: 'guarniciones',
    description: 'Patacones crujientes al estilo amazónico.',
    tag: 'Amazónico',
    image: `${IMG}/patacones.webp`,
  },

  // ═══════════════════════════════════════════
  // BEBIDAS
  // ═══════════════════════════════════════════
  {
    id: 'bebida-001',
    name: 'Refresco de Cocona',
    price: 2.0,
    category: 'bebidas',
    description: 'Refresco natural de cocona, fruta amazónica.',
    tag: 'Amazónico',
    image: `${IMG}/refresco-de-cocona.webp`,
  },
  // {
  //   id: 'bebida-002',
  //   name: 'Refresco de Camu Camu',
  //   price: 2.0,
  //   category: 'bebidas',
  //   description: 'Refresco de camu camu, rico en vitamina C.',
  //   tag: 'Amazónico',
  //   image: `${IMG}/refresco-de-camu-camu.webp`, 
  
  // },
  {
    id: 'bebida-003',
    name: 'Gaseosa KR 3L',
    price: 9.50,
    category: 'bebidas',
    description: 'Gaseosa KR fría y refrescante.',
    image: `${IMG}/gaseosa-kr-3lt.webp`,
  },
  {
    id: 'bebida-004',
    name: 'Agua sin Gas',
    price: 2.0,
    category: 'bebidas',
    description: 'Agua mineral sin gas.',
    image: `${IMG}/agua-san-carlos.webp`,
  },
  {
    id: 'bebida-005',
    name: 'Coca Cola',
    price: 4.0,
    category: 'bebidas',
    description: 'Coca Cola clásica bien fría.',
    image: `${IMG}/coca-cola.webp`,
  },
  {
    id: 'bebida-006',
    name: 'Inca Kola',
    price: 4.0,
    category: 'bebidas',
    description: 'La bebida del Perú, bien fría.',
    tag: 'Popular',
    image: `${IMG}/inca-kola.webp`,
  },
  {
    id: 'bebida-007',
    name: 'Volt',
    price: 4.0,
    category: 'bebidas',
    description: 'Energizante Volt para recargar energías.',
    image: `${IMG}/volt.webp`,
  },
  {
    id: 'bebida-008',
    name: 'Sporade',
    price: 4.0,
    category: 'bebidas',
    description: 'Bebida rehidratante Sporade.',
    image: `${IMG}/sporade.webp`,
  },
  {
    id: 'bebida-009',
    name: 'Cifrut',
    price: 2.0,
    category: 'bebidas',
    description: 'Bebida frutal Cifrut.',
    image: `${IMG}/cifrut-de-naranja.webp`,
  },
  {
    id: 'bebida-012',
    name: 'Coca Cola 3L',
    price: 16.0,
    category: 'bebidas',
    description: 'Coca Cola familiar 3 litros.',
    image: `${IMG}/coca-cola-3l.webp`,
  },
  {
    id: 'bebida-013',
    name: 'Inca Kola 3L',
    price: 16.0,
    category: 'bebidas',
    description: 'Inca Kola familiar 3 litros.',
    image: `${IMG}/inca-kola-3l.webp`,
  },
];

export const categoryLabels: Record<string, string> = {
  comidas: 'Comidas',
  guarniciones: 'Guarniciones',
  bebidas: 'Bebidas',
};

export const categoryEmojis: Record<string, string> = {
  comidas: '🍽️',
  guarniciones: '🍟',
  bebidas: '🥤',
};
