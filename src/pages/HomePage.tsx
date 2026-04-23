import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { menuProducts } from '../data/menu';
import { ProductCard } from '../components/ui/ProductCard';

const WHATSAPP_URL = 'https://wa.me/51956278650';
const TEL_URL = 'tel:+51910501515';

/* ✅ ICONO REUTILIZABLE */
const WhatsAppIcon = () => (
  <svg
    className="w-5 h-5 flex-shrink-0"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.121 1.533 5.854L.072 23.5a.5.5 0 00.613.613l5.64-1.46A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-4.98-1.36l-.356-.212-3.695.955.984-3.594-.232-.37A9.818 9.818 0 0112 2.182c5.42 0 9.818 4.398 9.818 9.818S17.42 21.818 12 21.818z"/>
  </svg>
);

export function HomePage() {
  useSEO({
    title: 'Inicio – Restaurante con Delivery en Pucallpa',
    description:
      'Alesha Food: el mejor restaurante con delivery en Pucallpa, Perú.',
  });

  const featured = menuProducts.filter((p) => p.tag === 'Popular').slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <h1 className="text-5xl font-black mb-4">Alesha Food</h1>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            
            {/* MENÚ */}
            <Link
              to="/menu"
              className="px-6 py-4 font-bold rounded-xl bg-[#f4951f] text-[#1d150b]"
            >
              Ver Menú
            </Link>

            {/* ✅ WHATSAPP (ARREGLADO) */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold
              border-2 border-[#25D366] text-white hover:bg-[#25D366] transition"
            >
              <WhatsAppIcon />
              <span>Escribir al WhatsApp</span>
            </a>

            {/* TEL */}
            <a
              href={TEL_URL}
              className="px-6 py-4 rounded-xl border text-white"
            >
              Llamar
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {featured.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                animationDelay={i * 80}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="py-12">
        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-3 justify-center">

            <Link
              to="/menu"
              className="px-6 py-4 bg-[#f4951f] rounded-xl font-bold"
            >
              Ver Menú
            </Link>

            {/* ✅ WHATSAPP CONSISTENTE */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold
              bg-[#25D366] text-white hover:bg-[#1ebe5d]"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>

            <a
              href={TEL_URL}
              className="px-6 py-4 rounded-xl border"
            >
              Llamar
            </a>
          </div>
        </div>
      </section>
    </>
  );
}