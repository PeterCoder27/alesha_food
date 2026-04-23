import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useCart } from '../hooks/useCart';
import { sanitizeText, isValidName, formatPrice } from '../utils/sanitize';
import { buildWhatsAppMessage, openWhatsApp } from '../utils/whatsapp';
import { Button } from '../components/ui/Button';
import type { CustomerInfo } from '../types';

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' fill='%23f3f4f6'%3E%3Crect width='80' height='80'/%3E%3Ctext x='50%25' y='50%25' font-size='28' text-anchor='middle' dominant-baseline='middle'%3E🍽️%3C/text%3E%3C/svg%3E";

interface FormErrors {
  firstName?: string;
  lastName?: string;
}

// Campo de formulario reutilizable
function FormField({
  id,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
}: {
  id: keyof CustomerInfo;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  autoComplete: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold text-[#1d150b]">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, 50))}
        placeholder={placeholder}
        maxLength={50}
        autoComplete={autoComplete}
        className={`px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all
          ${error
            ? 'border-red-400 bg-red-50 focus:ring-red-300'
            : 'border-gray-200 focus:border-[#f4951f] focus:ring-[#f4951f]/20'
          }`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-500 flex items-center gap-1" role="alert">
          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutPage() {
  useSEO({
    title: 'Confirmar Pedido',
    description: 'Confirma tu pedido en Alesha Food y recíbelo en Pucallpa.',
  });

  const { items, totalPrice, clearCart, isEmpty } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState<CustomerInfo>({ firstName: '', lastName: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isEmpty && !confirmed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
        <span className="text-6xl">🛒</span>
        <h1 className="text-2xl font-black text-[#1d150b]">Tu carrito está vacío</h1>
        <p className="text-gray-500">Agrega productos antes de confirmar tu pedido.</p>
        <Button onClick={() => navigate('/menu')}>Ver Menú</Button>
      </div>
    );
  }

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!form.firstName.trim()) {
      newErrors.firstName = 'El nombre es obligatorio.';
    } else if (!isValidName(form.firstName)) {
      newErrors.firstName = 'Solo letras y espacios (2–50 caracteres).';
    }
    if (!form.lastName.trim()) {
      newErrors.lastName = 'El apellido es obligatorio.';
    } else if (!isValidName(form.lastName)) {
      newErrors.lastName = 'Solo letras y espacios (2–50 caracteres).';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(field: keyof CustomerInfo, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const safeCustomer: CustomerInfo = {
      firstName: sanitizeText(form.firstName),
      lastName: sanitizeText(form.lastName),
    };
    const message = buildWhatsAppMessage(safeCustomer, items, totalPrice);
    setConfirmed(true);
    clearCart();
    openWhatsApp(message);
    navigate('/');
  }

  return (
    <div className="min-h-screen py-8 sm:py-10 px-4" style={{ background: '#fafaf9' }}>
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#1d150b] transition-colors mb-4 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Volver
          </button>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1d150b]">Confirmar Pedido</h1>
          <p className="text-gray-500 mt-1 text-sm">Solo necesitamos tu nombre para armar el pedido.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-5 sm:gap-6">

          {/* ── Formulario ── */}
          <div className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 flex flex-col gap-5"
              aria-label="Formulario de pedido"
            >
              <h2 className="font-black text-base sm:text-lg text-[#1d150b] flex items-center gap-2">
                👤 Tus datos
              </h2>

              <FormField
                id="firstName"
                label="Nombre"
                value={form.firstName}
                onChange={(v) => handleChange('firstName', v)}
                placeholder="Ej: Ana"
                autoComplete="given-name"
                error={errors.firstName}
              />

              <FormField
                id="lastName"
                label="Apellido"
                value={form.lastName}
                onChange={(v) => handleChange('lastName', v)}
                placeholder="Ej: García"
                autoComplete="family-name"
                error={errors.lastName}
              />

              {/* Aviso delivery */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                <span className="text-xl flex-shrink-0">⚠️</span>
                <div>
                  <p className="text-sm font-bold text-amber-800">Nota sobre el delivery</p>
                  <p className="text-sm text-amber-700 mt-0.5">
                    El delivery tiene un costo adicional. El restaurante se contactará contigo
                    para coordinarlo.
                  </p>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                fullWidth
                variant="whatsapp"
                disabled={loading}
              >
                {loading ? 'Enviando...' : '📲 Enviar Pedido por WhatsApp'}
              </Button>

              <p className="text-xs text-gray-400 text-center">
                Al confirmar, te redirigiremos a WhatsApp con tu pedido listo.
              </p>
            </form>
          </div>

          {/* ── Resumen del pedido ── */}
          <aside className="md:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 sticky top-24">
              <h2 className="font-black text-base sm:text-lg text-[#1d150b] mb-4 flex items-center gap-2">
                🧾 Resumen
              </h2>

              <ul className="flex flex-col gap-3 mb-4 max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li
                    key={item.product.id}
                    className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
                  >
                    {/* Imagen miniatura */}
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <img
                        src={item.product.image || PLACEHOLDER}
                        alt={item.product.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                        width={40}
                        height={40}
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = PLACEHOLDER; }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-[#1d150b] truncate leading-tight">
                        {item.product.name}
                      </p>
                      <p className="text-gray-400 text-xs">×{item.quantity}</p>
                    </div>

                    <span className="font-black text-sm text-[#1d150b] flex-shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Total */}
              <div className="rounded-xl px-4 py-3 flex justify-between items-center"
                style={{ background: '#fef3e2' }}
              >
                <span className="text-gray-700 font-semibold text-sm">Total estimado</span>
                <span className="text-xl sm:text-2xl font-black text-[#1d150b]">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">* Delivery no incluido</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
