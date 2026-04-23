import type { CartItem, CustomerInfo } from '../types';
import { formatPrice } from './sanitize';

// ─────────────────────────────────────────────
// WHATSAPP ORDER GENERATOR
// ─────────────────────────────────────────────

const WHATSAPP_NUMBER = '51956278650';

export function buildWhatsAppMessage(
  customer: CustomerInfo,
  items: CartItem[],
  total: number
): string {
  const timestamp = new Date().toLocaleString('es-PE', {
    timeZone: 'America/Lima',
    dateStyle: 'short',
    timeStyle: 'short',
  });

  const itemsList = items
    .map(
      (item) =>
        `  • ${item.product.name} x${item.quantity} — ${formatPrice(
          item.product.price * item.quantity
        )}`
    )
    .join('\n');

  const message = [
    '*NUEVO PEDIDO — Alesha Food*',
    '─────────────────────────',
    `*Cliente:* ${customer.firstName} ${customer.lastName}`,
    `*Fecha:* ${timestamp}`,
    '',
    '*Mi pedido:*',
    itemsList,
    '',
    '─────────────────────────',
    `*Total: ${formatPrice(total)}*`,
    '',
    '_Entiendo que el delivery tiene un costo adicional que el restaurante me comunicará._',
    '',
    '¡Confirmo mi pedido!',
  ].join('\n');

  return message;
}

export function openWhatsApp(message: string): void {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
