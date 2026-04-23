import { Link } from 'react-router-dom';

const WHATSAPP_URL = 'https://wa.me/51956278650';
const TEL_URL = 'tel:+51910501515';
const TEL_DISPLAY = '+51 910 501 515';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="text-white mt-auto"
      style={{ background: 'linear-gradient(160deg, #1d150b 0%, #110d06 100%)' }}
      role="contentinfo"
    >
      {/* Franja de color de marca */}
      <div className="h-1 w-full" style={{ background: '#f4951f' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 mb-10">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Alesha Food"
                className="w-10 h-10 rounded-full object-cover border-2 border-[#f4951f]/50"
                width={40}
                height={40}
              />
              <span className="font-black text-lg">Alesha Food</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              El mejor sabor amazónico en Pucallpa, Perú. Delivery a domicilio.
            </p>

            {/* Botones de contacto prominentes */}
            <div className="flex flex-col gap-2 mt-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl
                  bg-[#25D366] text-white text-sm font-bold hover:bg-[#1ebe5d]
                  transition-colors w-full sm:w-auto"
                aria-label="Abrir WhatsApp de Alesha Food"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.121 1.533 5.854L.072 23.5a.5.5 0 00.613.613l5.64-1.46A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-4.98-1.36l-.356-.212-3.695.955.984-3.594-.232-.37A9.818 9.818 0 0112 2.182c5.42 0 9.818 4.398 9.818 9.818S17.42 21.818 12 21.818z"/>
                </svg>
                WhatsApp
              </a>
              <a
                href={TEL_URL}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl
                  bg-white/10 text-white text-sm font-bold hover:bg-white/20
                  transition-colors border border-white/10 w-full sm:w-auto"
                aria-label={`Llamar a Alesha Food: ${TEL_DISPLAY}`}
              >
                📞 Llamar ahora
              </a>
            </div>
          </div>

          {/* Navegación */}
          <nav aria-label="Links del footer">
            <h3 className="font-bold text-xs uppercase tracking-widest text-[#f4951f] mb-4">
              Navegación
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/menu', label: 'Menú' },
                { to: '/nosotros', label: 'Quiénes Somos' },
                { to: '/contacto', label: 'Contacto' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-[#f4951f] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <h3 className="font-bold text-xs uppercase tracking-widest text-[#f4951f] mb-4">
              Contacto
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>Pucallpa, Ucayali, Perú</span>
              </li>
              <li className="flex items-start gap-2">
                <span>🕐</span>
                <span>Lun–Dom: 11:00 am – 10:00 pm</span>
              </li>
              <li className="flex items-start gap-2">
                <span>📦</span>
                <span>Solo delivery — llevamos tu pedido</span>
              </li>
              <li className="flex items-start gap-2">
                <span>📞</span>
                <a href={TEL_URL} className="hover:text-[#f4951f] transition-colors">
                  {TEL_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span>💬</span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f4951f] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {currentYear} Alesha Food. Todos los derechos reservados.</p>
          <p>Pucallpa, Ucayali 🇵🇪</p>
        </div>
      </div>
    </footer>
  );
}
