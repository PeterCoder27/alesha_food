import { useState, useMemo } from 'react';
import { useSEO } from '../hooks/useSEO';
import { menuProducts, categoryLabels, categoryEmojis } from '../data/menu';
import { ProductCard } from '../components/ui/ProductCard';
import type { ProductCategory } from '../types';

type FilterCategory = ProductCategory | 'todos';

const FILTERS: { value: FilterCategory; label: string }[] = [
  { value: 'todos',        label: '🍴 Todos' },
  { value: 'comidas',      label: '🍽️ Comidas' },
  { value: 'guarniciones', label: '🍟 Guarniciones' },
  { value: 'bebidas',      label: '🥤 Bebidas' },
];

export function MenuPage() {
  useSEO({
    title: 'Menú – Comida en Pucallpa',
    description:
      'Explora el menú completo de Alesha Food: tequeños, broster, salchipapas, cecina, guarniciones y bebidas amazónicas. Delivery en Pucallpa, Perú.',
  });

  const [activeFilter, setActiveFilter] = useState<FilterCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    let result = menuProducts;
    if (activeFilter !== 'todos') {
      result = result.filter((p) => p.category === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeFilter, searchQuery]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const p of filtered) {
      if (!map.has(p.category)) map.set(p.category, []);
      map.get(p.category)!.push(p);
    }
    return map;
  }, [filtered]);

  return (
    <div className="min-h-screen bg-white">
      {/* ── Page Header ── */}
      <section
        className="text-white py-14 sm:py-16 px-4"
        style={{ background: 'linear-gradient(135deg, #1d150b 0%, #2d2010 100%)' }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#f4951f] text-xs sm:text-sm uppercase tracking-widest font-bold mb-2">
            Pucallpa, Perú
          </p>
          <h1 className="text-4xl sm:text-5xl font-black mb-3">Nuestro Menú</h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto">
            Elige lo que más te antoje y arma tu pedido. Lo llevamos hasta tu puerta. 🛵
          </p>
        </div>
      </section>

      {/* ── Filtros & Búsqueda ── */}
      <section className="sticky top-16 z-20 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">

          {/* Filtros de categoría */}
          <div
            className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-hide"
            role="group"
            aria-label="Filtrar por categoría"
          >
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap
                  transition-all duration-200 cursor-pointer flex-shrink-0
                  ${activeFilter === f.value
                    ? 'text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-[#f4951f]'
                  }`}
                style={activeFilter === f.value ? { background: '#f4951f' } : {}}
                aria-pressed={activeFilter === f.value}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Búsqueda */}
          <div className="relative sm:w-64 flex-shrink-0">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              placeholder="Buscar producto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-full text-sm
                focus:outline-none focus:ring-2 focus:border-transparent transition-all"
              style={{ '--tw-ring-color': '#f4951f' } as React.CSSProperties}
              aria-label="Buscar productos"
            />
          </div>
        </div>
      </section>

      {/* ── Grid de productos ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10" aria-live="polite">
        {grouped.size === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🔍</span>
            <h2 className="text-xl font-bold text-gray-700 mb-2">Sin resultados</h2>
            <p className="text-gray-400 text-sm">
              No encontramos productos que coincidan. Intenta con otra búsqueda.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveFilter('todos'); }}
              className="mt-4 text-sm font-bold text-[#f4951f] hover:underline cursor-pointer"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-10 sm:gap-14">
            {[...grouped.entries()].map(([category, products]) => (
              <div key={category}>
                {/* Cabecera de categoría */}
                <div className="flex items-center gap-3 mb-5 sm:mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: '#fef3e2' }}
                  >
                    {categoryEmojis[category]}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1d150b]">
                    {categoryLabels[category]}
                  </h2>
                  <span className="text-sm text-gray-400 font-medium">
                    ({products.length})
                  </span>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>

                {/* Grid responsivo: 2 cols mobile, 3 tablet, 4 desktop */}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                  {products.map((product, i) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      animationDelay={i * 60}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
