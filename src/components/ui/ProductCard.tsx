import { useState, useCallback } from 'react';
import type { Product } from '../../types';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/sanitize';
import { Badge } from './Badge';
import { Button } from './Button';
import { cn } from '../../utils/cn';

interface ProductCardProps {
  product: Product;
  animationDelay?: number;
}

// Placeholder SVG como data URL para imágenes faltantes
const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' fill='%23f3f4f6'%3E%3Crect width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='60' text-anchor='middle' dominant-baseline='middle'%3E🍽️%3C/text%3E%3C/svg%3E";

function getTagVariant(tag?: string): 'default' | 'popular' | 'new' | 'amazon' | 'especial' {
  if (!tag) return 'default';
  const map: Record<string, 'popular' | 'new' | 'amazon' | 'especial'> = {
    Popular:   'popular',
    Nuevo:     'new',
    Especial:  'especial',
    Amazónico: 'amazon',
  };
  return map[tag] ?? 'default';
}

export function ProductCard({ product, animationDelay = 0 }: ProductCardProps) {
  const { addItem, items } = useCart();
  const cartItem = items.find((i) => i.product.id === product.id);
  const inCart = cartItem ? cartItem.quantity : 0;
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = useCallback(() => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 700);
  }, [addItem, product]);

  return (
    <article
      className={cn(
        'bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-hidden',
        'transition-all duration-300 ease-out',
        'hover:-translate-y-1 hover:shadow-lg hover:border-[#f4951f]/30',
        'group animate-fade-in-up'
      )}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* ── Imagen del producto (aspect-square 1:1) ── */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 flex-shrink-0">
        <img
          src={imgError || !product.image ? PLACEHOLDER : product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className={cn(
            'w-full h-full object-cover',
            'transition-transform duration-500 group-hover:scale-105'
          )}
          width={400}
          height={400}
        />

        {/* Tag superpuesto en la imagen */}
        {product.tag && (
          <div className="absolute top-2.5 left-2.5">
            <Badge variant={getTagVariant(product.tag)}>{product.tag}</Badge>
          </div>
        )}

        {/* Feedback visual: ✓ al agregar */}
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center bg-[#f4951f]/90',
            'transition-all duration-300',
            added ? 'opacity-100' : 'opacity-0 pointer-events-none'
          )}
          aria-hidden="true"
        >
          <span className="text-white text-4xl font-black animate-scale-in">✓</span>
        </div>
      </div>

      {/* ── Contenido ── */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        {/* Nombre y descripción */}
        <div className="flex-1">
          <h3 className="font-bold text-[#1d150b] text-sm sm:text-base leading-snug line-clamp-2">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed line-clamp-2 mt-1">
              {product.description}
            </p>
          )}
        </div>

        {/* Precio + acción */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-black text-[#1d150b]">
              {formatPrice(product.price)}
            </span>
            {inCart > 0 && (
              <span className="text-[10px] font-semibold text-[#006837]">
                ×{inCart} en carrito
              </span>
            )}
          </div>

          <Button
            size="sm"
            onClick={handleAdd}
            aria-label={`Agregar ${product.name} al carrito`}
            className={cn(
              'flex-shrink-0 text-xs sm:text-sm',
              added && 'bg-[#006837] border-[#006837]'
            )}
          >
            {added ? '✓ Listo' : '+ Agregar'}
          </Button>
        </div>
      </div>
    </article>
  );
}
