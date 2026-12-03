'use client';

import { createContext, useContext } from 'react';
import { buildSiteContact, type SiteContact } from '@/lib/site-contact';

const SiteContactContext = createContext<SiteContact>(buildSiteContact({}));

export function SiteContactProvider({
  value,
  children,
}: {
  value: SiteContact;
  children: React.ReactNode;
}) {
  return <SiteContactContext.Provider value={value}>{children}</SiteContactContext.Provider>;
}

export function useSiteContact(): SiteContact {
  return useContext(SiteContactContext);
}
