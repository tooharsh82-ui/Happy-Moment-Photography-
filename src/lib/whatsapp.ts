export const STUDIO_PHONE_RAW = '+918789681563';
export const STUDIO_PHONE_DISPLAY = '+91 8789681563';
export const WHATSAPP_NUMBER = '918789681563';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Happy Moment Photography! I would like to inquire about photography & cinema packages in Arrah.'
);

export const CONSULTATION_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Happy Moment Photography! I would like to schedule an in-person consultation at your Arrah studio.'
);

export const CUSTOM_COVERAGE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Happy Moment Photography! I need custom coverage combining multiple ceremonies or days. Could we discuss details?'
);
