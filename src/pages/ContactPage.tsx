import { useSEO } from '../hooks/useSEO';

const WHATSAPP_URL = 'https://wa.me/51956278650';
const TEL_URL = 'tel:+51956278650';
const TEL_DISPLAY = '+51 910 501 515';

export function ContactPage() {
  useSEO({
    title: 'Contacto – Alesha Food Pucallpa',
    description:
      'Contáctanos en Alesha Food. Delivery en Pucallpa, Perú. Escríbenos por WhatsApp o llámanos para hacer tu pedido.',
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
            Estamos aquí para ti
          </p>
          <h1 className="text-4xl sm:text-5xl font-black mb-4">Contacto</h1>
          <p className="text-gray-300 text-base sm:text-lg">
            ¿Tienes alguna consulta o quieres hacer tu pedido? Contáctanos al instante.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">

            {/* Info de contacto */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xl sm:text-2xl font-black text-[#1d150b]">
                Información de contacto
              </h2>

              <div className="flex flex-col gap-3">
                {[
                  {
                    icon: '📍',
                    label: 'Ubicación',
                    value: 'Pucallpa, Ucayali, Perú',
                    sub: 'Cobertura de delivery local',
                  },
                  {
                    icon: '📦',
                    label: 'Modalidad',
                    value: 'Solo Delivery',
                    sub: 'Llevamos tu pedido hasta donde estés',
                  },
                  {
                    icon: '🕐',
                    label: 'Horario',
                    value: 'Lun – Dom: 11:00 am – 10:00 pm',
                    sub: 'Hora de Pucallpa (PET)',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex gap-4 items-start p-4 rounded-xl border border-gray-100
                      hover:border-[#f4951f]/30 hover:bg-orange-50/30 transition-all"
                  >
                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">
                        {item.label}
                      </p>
                      <p className="font-bold text-[#1d150b] text-sm sm:text-base">{item.value}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Botones de contacto prominentes */}
              <div className="flex flex-col gap-3 mt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 py-4 px-6 rounded-2xl
                    bg-[#25D366] text-white font-black text-base
                    hover:bg-[#1ebe5d] transition-all hover:scale-[1.02] active:scale-[0.98]
                    shadow-md hover:shadow-lg"
                  aria-label="Abrir WhatsApp de Alesha Food"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.121 1.533 5.854L.072 23.5a.5.5 0 00.613.613l5.64-1.46A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-4.98-1.36l-.356-.212-3.695.955.984-3.594-.232-.37A9.818 9.818 0 0112 2.182c5.42 0 9.818 4.398 9.818 9.818S17.42 21.818 12 21.818z"/>
                  </svg>
                  Escribir al WhatsApp
                </a>

                <a
                  href={TEL_URL}
                  className="flex items-center justify-center gap-3 py-4 px-6 rounded-2xl
                    font-black text-base text-white
                    hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]
                    shadow-md hover:shadow-lg"
                  style={{ background: '#1d150b' }}
                  aria-label={`Llamar a Alesha Food: ${TEL_DISPLAY}`}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  Llamar: {TEL_DISPLAY}
                </a>
              </div>
            </div>

            {/* CTA WhatsApp + nota delivery */}
            <div className="flex flex-col gap-5">
              <h2 className="text-xl sm:text-2xl font-black text-[#1d150b]">
                Haz tu pedido ahora
              </h2>

              <div
                className="rounded-2xl border border-gray-100 p-7 sm:p-8 flex flex-col gap-5 text-center"
                style={{ background: 'linear-gradient(135deg, #fef9f0 0%, #fff 100%)' }}
              >
                <span className="text-6xl sm:text-7xl">💬</span>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#1d150b] mb-2">
                    La forma más rápida
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Escríbenos directamente. Elige tus productos en el menú,
                    arma tu carrito y te enviamos el pedido en segundos.
                  </p>
                </div>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4
                    bg-[#25D366] text-white font-black rounded-xl
                    hover:bg-[#20BD5C] transition-all hover:scale-[1.02] active:scale-[0.98]
                    shadow-md hover:shadow-lg text-sm sm:text-base"
                  aria-label="Abrir WhatsApp de Alesha Food"
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.121 1.533 5.854L.072 23.5a.5.5 0 00.613.613l5.64-1.46A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-4.98-1.36l-.356-.212-3.695.955.984-3.594-.232-.37A9.818 9.818 0 0112 2.182c5.42 0 9.818 4.398 9.818 9.818S17.42 21.818 12 21.818z"/>
                  </svg>
                  Abrir WhatsApp
                </a>

                <a
                  href={TEL_URL}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3
                    border-2 text-sm font-bold rounded-xl transition-all
                    hover:scale-[1.02] active:scale-[0.98]"
                  style={{ borderColor: '#1d150b', color: '#1d150b' }}
                  aria-label={`Llamar: ${TEL_DISPLAY}`}
                >
                  📞 Llamar: {TEL_DISPLAY}
                </a>

                <p className="text-xs text-gray-400">
                  También puedes ir al Menú, armar tu carrito y enviar el pedido automáticamente.
                </p>
              </div>

              {/* Aviso delivery */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                <span className="text-xl flex-shrink-0">⚠️</span>
                <div>
                  <p className="text-sm font-bold text-amber-800">Nota sobre el delivery</p>
                  <p className="text-sm text-amber-700 mt-0.5">
                    El costo de delivery varía según tu ubicación en Pucallpa.
                    El restaurante te informará el monto exacto al contactarte.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
