import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export function NotFoundPage() {
  useSEO({
    title: 'Página no encontrada',
    description: 'La página que buscas no existe en Alesha Food.',
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
      <span className="text-7xl sm:text-8xl animate-bounce">🍽️</span>
      <h1 className="text-4xl sm:text-5xl font-black text-[#1d150b]">404</h1>
      <p className="text-lg font-bold text-gray-600">Página no encontrada</p>
      <p className="text-gray-400 text-sm max-w-xs">
        La página que buscas no existe. Vuelve al inicio o explora nuestro menú.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        <Link
          to="/"
          className="px-6 py-3 font-bold rounded-xl text-white transition-all
            hover:scale-105 active:scale-95"
          style={{ background: '#1d150b' }}
        >
          Ir al Inicio
        </Link>
        <Link
          to="/menu"
          className="px-6 py-3 font-bold rounded-xl text-[#1d150b] transition-all
            hover:scale-105 active:scale-95"
          style={{ background: '#f4951f' }}
        >
          Ver Menú 🍽️
        </Link>
      </div>
    </div>
  );
}
