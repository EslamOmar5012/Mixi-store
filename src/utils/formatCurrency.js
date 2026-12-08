import { siteConfig } from '@/config/siteConfig';

export function formatCurrency(amount) {
  return `${amount} ${siteConfig.currency}`;
}
