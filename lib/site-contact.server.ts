import { buildSiteContact, type SiteContact } from '@/lib/site-contact';

// How long the site keeps the numbers before re-reading them from the admin settings.
const REVALIDATE_SECONDS = 60;

export async function getSiteContact(): Promise<SiteContact> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return buildSiteContact({});

  try {
    const res = await fetch(
      `${url}/rest/v1/site_config?select=key,value&key=in.(whatsapp_number,store_phone)`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        next: { revalidate: REVALIDATE_SECONDS },
      }
    );
    if (!res.ok) throw new Error(`site_config: HTTP ${res.status}`);
    const rows = (await res.json()) as { key: string; value: string | null }[];
    return buildSiteContact(Object.fromEntries(rows.map((r) => [r.key, r.value])));
  } catch (error) {
    console.error('Error fetching site contact:', error);
    return buildSiteContact({});
  }
}
