import { business } from "@/config/business";

export function getWhatsAppUrl(message?: string) {
  const defaultMessage = `Hi ${business.name}! I'd like to know more about your café.`;

  const text = encodeURIComponent(message || defaultMessage);

  return `https://wa.me/${business.whatsapp}?text=${text}`;
}