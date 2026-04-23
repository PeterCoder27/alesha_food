import { useState, useEffect, useCallback } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { CartDrawer } from '../ui/CartDrawer';

export function Navbar() {
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const location = useLocation();

  // Cerrar menú móvil en cambio de ruta
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Detectar scroll para sombra
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Animación bump al cambiar totalItems
  useEffect(() => {
    if (totalItems > 0) {
      setCartBump(true);
      const t = setTimeout(() => setCartBump(false), 400);
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/menu', label: 'Menú' },
    { to: '/nosotros', label: 'Quiénes Somos' },
    { to: '/contacto', label: 'Contacto' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-30 bg-white transition-all duration-300 ${
          scrolled ? 'shadow-md' : 'shadow-none border-b border-gray-100'
        }`}
      >
        <nav
          className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2"
          aria-label="Navegación principal"
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 group flex-shrink-0"
            aria-label="Alesha Food - Ir al inicio"
          >
            <img
              src="/images/logo.png"
              alt="Alesha Food Logo"
              className="w-9 h-9 rounded-full object-cover border-2 border-[#f4951f] group-hover:scale-105 transition-transform"
              width={36}
              height={36}
            />
            <span className="font-black text-base sm:text-lg text-[#1d150b] tracking-tight group-hover:text-[#f4951f] transition-colors">
              Alesha Food
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#f4951f] text-white shadow-sm'
                      : 'text-gray-600 hover:text-[#1d150b] hover:bg-orange-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Derecha: Carrito + hamburguesa */}
          <div className="flex items-center gap-2">
            {/* Botón carrito */}
            <button
              onClick={openCart}
              className={`relative p-2.5 rounded-xl transition-all cursor-pointer
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4951f] focus-visible:ring-offset-2
                ${totalItems > 0
                  ? 'bg-[#f4951f] text-white hover:bg-[#d97f10]'
                  : 'bg-[#1d150b] text-white hover:bg-[#2d2510]'
                }`}
              aria-label={`Abrir carrito, ${totalItems} productos`}
            >
              <svg
                className={`w-5 h-5 ${cartBump ? 'animate-pulse-cart' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white text-[#f4951f]
                  text-[10px] font-black rounded-full flex items-center justify-center border border-[#f4951f]">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Hamburguesa móvil */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2.5 rounded-xl border border-gray-200 hover:bg-orange-50 hover:border-[#f4951f]/30
                transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-5 h-5 text-[#1d150b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Menú móvil con animación */}
        <div
          className={`md:hidden border-t border-gray-100 bg-white overflow-hidden
            transition-all duration-300 ease-in-out
            ${mobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#f4951f] text-white'
                      : 'text-[#1d150b] hover:bg-orange-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* WhatsApp y tel en menú móvil */}
            <div className="flex gap-2 mt-2 pt-2 border-t border-gray-100">
              <a
                href="https://wa.me/51900000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                  bg-[#25D366] text-white text-sm font-bold hover:bg-[#1ebe5d] transition-colors"
              >
                💬 WhatsApp
              </a>
              <a
                href="tel:+51900000000"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                  bg-[#1d150b] text-white text-sm font-bold hover:bg-[#2d2510] transition-colors"
              >
                📞 Llamar
              </a>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer isOpen={cartOpen} onClose={closeCart} />
    </>
  );
}
