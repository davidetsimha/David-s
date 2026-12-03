import { formatPhoneForWhatsApp } from '@/lib/whatsapp';

// Used when the site_config table is unreachable or the setting is empty.
export const DEFAULT_PHONE = '058-749-5876';

export interface SiteContact {
  /** Human-readable phone, e.g. "058-749-5876" */
  phoneDisplay: string;
  /** href for phone links, e.g. "tel:+972587495876" */
  phoneHref: string;
  /** WhatsApp number in international digits, e.g. "972587495876" */
  whatsappNumber: string;
}

// "058-749-5876", "+972 58 749 5876", "972587495876"... -> "058-749-5876"
// Numbers that are not Israeli are shown as typed in the admin.
export function formatPhoneForDisplay(phone: string): string {
  const intl = formatPhoneForWhatsApp(phone);
  if (/^972\d{9}$/.test(intl)) {
    const local = '0' + intl.slice(3);
    return `${local.slice(0, 3)}-${local.slice(3, 6)}-${local.slice(6)}`;
  }
  return phone.trim();
}

export function buildSiteContact(config: {
  whatsapp_number?: string | null;
  store_phone?: string | null;
}): SiteContact {
  const whatsapp = config.whatsapp_number?.trim() || DEFAULT_PHONE;
  const phone = config.store_phone?.trim() || whatsapp;
  const phoneIntl = formatPhoneForWhatsApp(phone);
  return {
    phoneDisplay: formatPhoneForDisplay(phone),
    // A number left in local format (e.g. a 9-digit landline) is dialed as is.
    phoneHref: phoneIntl.startsWith('0') ? `tel:${phoneIntl}` : `tel:+${phoneIntl}`,
    whatsappNumber: formatPhoneForWhatsApp(whatsapp),
  };
}
