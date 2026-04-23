// ─────────────────────────────────────────────
// SECURITY UTILS — Input sanitization & XSS prevention
// ─────────────────────────────────────────────

/**
 * Strips HTML tags and encodes dangerous characters.
 * Prevents XSS from user input fields.
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .trim();
}

/**
 * Validates a name field: only letters, spaces, and accented chars.
 */
export function isValidName(value: string): boolean {
  const nameRegex = /^[a-zA-ZÀ-ÿñÑ\s'-]{2,50}$/;
  return nameRegex.test(value.trim());
}

/**
 * Formats price in Peruvian Sol format.
 */
export function formatPrice(amount: number): string {
  return `S/${amount.toFixed(2)}`;
}
