import { siteConfig } from '@/config/siteConfig';
import { formatCurrency } from '@/utils/formatCurrency';

export function buildWhatsappUrl({ cartItems, totalPrice, name, address }) {
  if (!cartItems.length) return '#';

  const itemsText = cartItems
    .map((item) => `${item.qty} x ${item.product.name}`)
    .join('%0A');

  const message =
    "Hello Mixi, I'd like to order:%0A" +
    itemsText +
    `%0ATotal: ${formatCurrency(totalPrice)}` +
    `%0AName: ${encodeURIComponent(name)}` +
    `%0AAddress: ${encodeURIComponent(address)}`;

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}
