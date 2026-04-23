import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export function AboutPage() {
  useSEO({
    title: 'Quiénes Somos – Restaurante Alesha Food Pucallpa',
    description:
      'Conoce la historia de Alesha Food, el restaurante con delivery en Pucallpa, Perú. Sabor amazónico, ingredientes frescos y atención personalizada.',
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section
        className="text-white py-14 sm:py-20 px-4 text-center"
        style={{ background: 'linear-gradient(135deg, #1d150b 0%, #2d2010 100%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <p className="text-[#f4951f] text-xs sm:text-sm uppercase tracking-widest font-bold mb-3">
            Nuestra Historia
          </p>
          <h1 className="text-4xl sm:text-5xl font-black mb-4">Quiénes Somos</h1>
          <p className="text-gray-300 text-base sm:text-lg">
            Detrás de cada plato hay pasión, sabor amazónico y mucho cariño.
          </p>
        </div>
      </section>

      {/* Contenido principal */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-4xl mx-auto">

          {/* Historia + Logo */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 items-center mb-14 sm:mb-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1d150b] mb-5">
                Sabor amazónico en cada plato 🌿
              </h2>
              <div className="flex flex-col gap-4 text-gray-600 leading-relaxed text-sm sm:text-base">
                <p>
                  Somos <strong className="text-[#1d150b]">Alesha Food</strong>, un restaurante
                  nacido en el corazón de Pucallpa, Ucayali, Perú. Nuestra misión es simple:
                  llevar el mejor sabor amazónico hasta la puerta de tu casa.
                </p>
                <p>
                  Especializados en <strong className="text-[#1d150b]">tequeños</strong> artesanales,{' '}
                  <strong className="text-[#1d150b]">broster</strong> crujiente, salchipapas y nuestra
                  emblemática <strong className="text-[#1d150b]">cecina con patacones</strong> —
                  un plato que define el alma gastronómica de la Amazonía.
                </p>
                <p>
                  Trabajamos con ingredientes frescos y locales, porque creemos que la mejor
                  comida viene de respetar los sabores de nuestra tierra.
                </p>
              </div>
            </div>

            {/* Logo */}
            <div className="flex justify-center">
              <div className="relative">
                <div
                  className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 shadow-2xl"
                  style={{ borderColor: '#f4951f' }}
                >
                  <img
                    src="/images/logo.png"
                    alt="Alesha Food"
                    className="w-full h-full object-cover"
                    width={224}
                    height={224}
                  />
                </div>
                <div
                  className="absolute -bottom-3 -right-3 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
                  style={{ background: '#f4951f' }}
                >
                  Pucallpa 🇵🇪
                </div>
              </div>
            </div>
          </div>

          {/* Valores */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-14">
            {[
              {
                icon: '❤️',
                title: 'Con amor',
                desc: 'Cada plato es preparado con dedicación y el cariño que mereces.',
                accent: '#f4951f',
              },
              {
                icon: '🌿',
                title: 'Ingredientes locales',
                desc: 'Usamos productos frescos de la región amazónica.',
                accent: '#006837',
              },
              {
                icon: '🛵',
                title: 'Solo delivery',
                desc: 'Llevamos la comida hasta donde estés en Pucallpa.',
                accent: '#1d150b',
              },
            ].map((value) => (
              <div
                key={value.title}
                className="border border-gray-100 rounded-2xl p-6 text-center
                  hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                style={{ borderTop: `3px solid ${value.accent}` }}
              >
                <span className="text-4xl block mb-3">{value.icon}</span>
                <h3 className="font-black text-[#1d150b] mb-2 text-base">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            className="rounded-2xl p-8 sm:p-10 text-white text-center"
            style={{ background: 'linear-gradient(135deg, #1d150b 0%, #2d2010 100%)' }}
          >
            <h2 className="text-2xl sm:text-3xl font-black mb-3">¿Listo para pedir?</h2>
            <p className="text-gray-400 mb-6 text-sm sm:text-base">
              Explora nuestro menú y haz tu pedido hoy.
            </p>
            <Link
              to="/menu"
              className="inline-block px-8 py-3.5 font-black rounded-xl
                transition-all hover:scale-105 active:scale-95 text-[#1d150b] text-sm sm:text-base"
              style={{ background: '#f4951f' }}
            >
              Ver el Menú
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
