import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/sanitize';
import { Button } from './Button';

// Placeholder para imágenes en el carrito
const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' fill='%23f3f4f6'%3E%3Crect width='80' height='80'/%3E%3Ctext x='50%25' y='50%25' font-size='28' text-anchor='middle' dominant-baseline='middle'%3E🍽️%3C/text%3E%3C/svg%3E";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, totalPrice, totalItems, isEmpty } = useCart();
  const navigate = useNavigate();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Cerrar con Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Bloquear scroll del body
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm sm:max-w-md bg-white shadow-2xl
          flex flex-col transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b border-gray-100"
          style={{ background: 'linear-gradient(135deg, #1d150b 0%, #2d2010 100%)' }}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">🛒</span>
            <h2 className="text-lg font-black text-white">Tu Pedido</h2>
            {totalItems > 0 && (
              <span className="bg-[#f4951f] text-white text-xs font-black px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer text-white/70 hover:text-white"
            aria-label="Cerrar carrito"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <span className="text-6xl">🛒</span>
              <p className="text-gray-700 font-bold text-lg">Tu carrito está vacío</p>
              <p className="text-gray-400 text-sm">Agrega productos desde el menú para comenzar</p>
              <Button variant="secondary" onClick={onClose}>
                Explorar Menú
              </Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {items.map((item) => (
                <li
                  key={item.product.id}
                  className="flex gap-3 items-center bg-gray-50 rounded-xl p-3 border border-gray-100 hover:border-[#f4951f]/20 transition-colors"
                >
                  {/* Imagen pequeña 1:1 */}
                  <div className="w-14 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                    <img
                      src={item.product.image || PLACEHOLDER}
                      alt={item.product.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      width={56}
                      height={56}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = PLACEHOLDER; }}
                    />
                  </div>

                  {/* Info del producto */}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-[#1d150b] truncate leading-tight">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {formatPrice(item.product.price)} c/u
                    </p>
                    {/* Subtotal */}
                    <p className="text-xs font-black text-[#f4951f] mt-0.5">
                      = {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>

                  {/* Controles de cantidad */}
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center
                          hover:bg-red-50 hover:border-red-300 hover:text-red-600
                          transition-all text-gray-700 font-bold cursor-pointer text-sm"
                        aria-label="Reducir cantidad"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-black text-sm text-[#1d150b]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center
                          hover:bg-[#f4951f]/10 hover:border-[#f4951f] hover:text-[#f4951f]
                          transition-all text-gray-700 font-bold cursor-pointer text-sm"
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Eliminar */}
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-gray-300 hover:text-red-500 transition-colors cursor-pointer flex-shrink-0"
                    aria-label={`Eliminar ${item.product.name}`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {!isEmpty && (
          <div className="border-t border-gray-100 px-4 py-4 flex flex-col gap-3 bg-gray-50">
            {/* Total */}
            <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-200">
              <span className="text-gray-600 font-semibold text-sm">Total estimado</span>
              <span className="text-2xl font-black text-[#1d150b]">
                {formatPrice(totalPrice)}
              </span>
            </div>

            {/* Aviso delivery */}
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-start gap-1.5">
              <span className="flex-shrink-0 mt-0.5">⚠️</span>
              <span>Delivery con costo adicional. El restaurante te contactará.</span>
            </p>

            {/* CTA */}
            <Button size="lg" fullWidth onClick={handleCheckout}>
              Confirmar Pedido 📲
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}
