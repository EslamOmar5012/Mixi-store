import { siteConfig } from '@/config/siteConfig';
import { formatCurrency } from '@/utils/formatCurrency';

export function buildWhatsappUrl({ cartItems, totalPrice, name = '', address = '' }) {
  if (!cartItems.length) return '#';

  const trimmedName = name.trim();
  const trimmedAddress = address.trim();

  const itemsLines = cartItems.map(
    ({ product, qty }) =>
      `• ${qty} x ${product.name} (${formatCurrency(product.price * qty)})`
  );

  const lines = [
    "Hello Mixi, I'd like to place an order:",
    '',
    ...itemsLines,
    '',
    `Total: ${formatCurrency(totalPrice)}`,
    `Name: ${trimmedName || 'Not provided'}`,
    `Address: ${trimmedAddress || 'Not provided'}`,
  ];

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}