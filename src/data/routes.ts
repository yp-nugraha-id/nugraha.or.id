export type Locale = 'id' | 'en';

export type PageKey =
  | 'home'
  | 'about'
  | 'philosophy'
  | 'roadmap'
  | 'governance'
  | 'heritage'
  | 'support'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface RouteEntry {
  key: PageKey;
  idPath: string;
  enPath: string;
  navLabelId: string;
  navLabelEn: string;
  inHeader: boolean;
  inFooter: boolean;
}

export const ROUTES: RouteEntry[] = [
  { key: 'home', idPath: '/', enPath: '/en/', navLabelId: 'Beranda', navLabelEn: 'Home', inHeader: true, inFooter: true },
  { key: 'about', idPath: '/tentang-ypni', enPath: '/en/about', navLabelId: 'Tentang YPNI', navLabelEn: 'About', inHeader: true, inFooter: true },
  { key: 'philosophy', idPath: '/filosofi-pendidikan', enPath: '/en/philosophy', navLabelId: 'Filosofi', navLabelEn: 'Philosophy', inHeader: true, inFooter: true },
  { key: 'roadmap', idPath: '/jenjang-pendidikan', enPath: '/en/education-roadmap', navLabelId: 'Jenjang Pendidikan', navLabelEn: 'Education Roadmap', inHeader: true, inFooter: true },
  { key: 'governance', idPath: '/tata-kelola', enPath: '/en/governance', navLabelId: 'Tata Kelola', navLabelEn: 'Governance', inHeader: true, inFooter: true },
  { key: 'heritage', idPath: '/jejak-sejarah', enPath: '/en/heritage', navLabelId: 'Jejak Sejarah', navLabelEn: 'Heritage', inHeader: false, inFooter: true },
  { key: 'support', idPath: '/kemitraan-dukungan', enPath: '/en/partnerships-support', navLabelId: 'Kemitraan', navLabelEn: 'Partnerships', inHeader: true, inFooter: true },
  { key: 'contact', idPath: '/kontak', enPath: '/en/contact', navLabelId: 'Kontak', navLabelEn: 'Contact', inHeader: true, inFooter: true },
  { key: 'privacy', idPath: '/kebijakan-privasi', enPath: '/en/privacy-policy', navLabelId: 'Kebijakan Privasi', navLabelEn: 'Privacy Policy', inHeader: false, inFooter: true },
  { key: 'terms', idPath: '/ketentuan-penggunaan', enPath: '/en/terms', navLabelId: 'Ketentuan Penggunaan', navLabelEn: 'Terms of Use', inHeader: false, inFooter: true },
];

export function getRoutePair(key: PageKey): { id: string; en: string } {
  const found = ROUTES.find((r) => r.key === key);
  return found ? { id: found.idPath, en: found.enPath } : { id: '/', en: '/en/' };
}

export function getRoutePath(key: PageKey, lang: Locale): string {
  const pair = getRoutePair(key);
  return lang === 'id' ? pair.id : pair.en;
}
