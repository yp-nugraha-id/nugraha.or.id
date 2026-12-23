import type { Locale } from './routes';

export const CORE_VALUES: Record<Locale, Array<{ num: string; title: string; desc: string }>> = {
  id: [
    {
      num: '01',
      title: 'Integritas dalam Amanah',
      desc: 'Bertindak jujur, sah, dan konsisten dengan amanah pendidikan serta menghindari klaim yang tidak didukung bukti.',
    },
    {
      num: '02',
      title: 'Martabat Manusia',
      desc: 'Menempatkan martabat, perkembangan, keselamatan, dan kemandirian peserta didik di atas prestise institusi.',
    },
    {
      num: '03',
      title: 'Keadilan Bertanggung Jawab',
      desc: 'Mengejar kesempatan yang adil secara proporsional dengan mempertimbangkan kebutuhan, mutu, keselamatan, dan kapasitas nyata.',
    },
    {
      num: '04',
      title: 'Belajar dan Bertumbuh',
      desc: 'Tetap reflektif, berorientasi pada bukti, terbuka mengakui kekeliruan, dan beradaptasi secara bertanggung jawab.',
    },
    {
      num: '05',
      title: 'Penatalayanan Tepercaya',
      desc: 'Memelihara kepercayaan melalui akuntabilitas atas kewenangan, bukti, pengetahuan, dan sumber daya lintas generasi.',
    },
  ],
  en: [
    {
      num: '01',
      title: 'Integrity in Stewardship',
      desc: 'Acting honestly, lawfully, and consistently with our educational trust while avoiding unsupported claims.',
    },
    {
      num: '02',
      title: 'Human Dignity',
      desc: 'Placing human dignity, safety, development, and learner agency above institutional prestige.',
    },
    {
      num: '03',
      title: 'Responsible Fairness',
      desc: 'Pursuing fair opportunity proportionally, balancing individual needs with quality, safety, and institutional capacity.',
    },
    {
      num: '04',
      title: 'Learning and Growth',
      desc: 'Remaining reflective, evidence-informed, willing to acknowledge errors, and adapting responsibly.',
    },
    {
      num: '05',
      title: 'Trusted Stewardship',
      desc: 'Earning trust through accountable stewardship of authority, evidence, knowledge, and resources across generations.',
    },
  ],
};

export const MISSIONS: Record<Locale, string[]> = {
  id: [
    'Memperluas kesempatan pendidikan yang adil secara bertanggung jawab dengan menjaga mutu, keselamatan, kepatuhan hukum, dan kapasitas institusi.',
    'Menumbuhkan pembelajar mandiri sepanjang hayat melalui pengembangan karakter, kompetensi, rasa ingin tahu, inisiatif, dan kemampuan untuk terus belajar.',
    'Merancang dan menyempurnakan perjalanan belajar yang bermakna, personal, relasional, dan berkesinambungan dengan standar yang adil dan dapat dipertanggungjawabkan.',
    'Membangun dan menjaga institusi pendidikan tepercaya melalui akuntabilitas, keputusan berbasis bukti, pengelolaan pengetahuan, dan kemampuan meneruskan amanah pendidikan lintas generasi.',
    'Belajar dan beradaptasi secara bertanggung jawab terhadap perubahan tanpa menyimpang dari Tujuan Institusional, martabat manusia, kepatuhan hukum, dan kepercayaan institusional.',
  ],
  en: [
    'Responsibly expanding fair educational opportunity while upholding quality, safety, legal compliance, and institutional capacity.',
    'Nurturing lifelong independent learners through the development of character, competence, curiosity, initiative, and the capacity to keep learning.',
    'Designing and refining a meaningful, context-attentive, relational, and continuous learning journey anchored in fair and accountable standards.',
    'Building and sustaining a trustworthy educational institution through accountability, evidence-informed decisions, knowledge stewardship, and intergenerational continuity.',
    'Learning and adapting responsibly to change without drifting from our Institutional Purpose, human dignity, legal compliance, or institutional trust.',
  ],
};

export const META_COPY: Record<Locale, Record<string, { title: string; description: string }>> = {
  id: {
    home: {
      title: 'Nugraha — Yayasan Pendidikan Nugraha Indonesia (YPNI)',
      description: 'Situs resmi YAYASAN PENDIDIKAN NUGRAHA INDONESIA (YPNI). Mengemban amanah pendidikan lintas generasi dengan tata kelola tepercaya dan identitas publik Nugraha.',
    },
    about: {
      title: 'Tentang YPNI & Amanah Pendiri — Yayasan Pendidikan Nugraha Indonesia',
      description: 'Profil resmi YAYASAN PENDIDIKAN NUGRAHA INDONESIA (berdiri 2026 di Kabupaten Bandung), makna nama Nugraha, dan prinsip keberlanjutan lintas generasi.',
    },
    philosophy: {
      title: 'Filosofi Pendidikan, Visi, Misi & Nilai — YPNI',
      description: 'Tujuan institusional terkunci, visi, lima misi, lima nilai inti, serta prinsip arsitektur sistem pembelajaran Nugraha.',
    },
    roadmap: {
      title: 'Peta Jalan Jenjang Pendidikan — TK hingga SMA/SMK Nugraha',
      description: 'Transparansi status satuan pendidikan YPNI: TK NUGRAHA dalam tahap persiapan dan SD–SMK NUGRAHA sebagai rencana pengembangan masa depan.',
    },
    governance: {
      title: 'Tata Kelola, Legalitas & Akuntabilitas — YPNI',
      description: 'Dokumen legalitas resmi (Akta No. 6, SK AHU, NIB), struktur tiga organ yayasan (Pembina, Pengurus, Pengawas), dan penatalayanan aset CSR.',
    },
    heritage: {
      title: 'Jejak Warisan Pendidikan: BIMBEL ANUGRAH — YPNI',
      description: 'Catatan sejarah dan pembelajaran pendidikan dari BIMBEL ANUGRAH sebagai identitas historis yang terpisah dari badan hukum YPNI.',
    },
    support: {
      title: 'Kemitraan CSR & Dukungan Kelembagaan — YPNI',
      description: 'Penjajakan kemitraan kelembagaan dan hibah sarana pendidikan (CSR) non-transaksional bersama YAYASAN PENDIDIKAN NUGRAHA INDONESIA.',
    },
    contact: {
      title: 'Kontak Resmi & Verifikasi Kanal — YPNI',
      description: 'Alamat resmi, email info@nugraha.or.id, WhatsApp resmi, dan Instagram YAYASAN PENDIDIKAN NUGRAHA INDONESIA.',
    },
    privacy: {
      title: 'Kebijakan Privasi (UU PDP) — YPNI',
      description: 'Kebijakan pemrosesan data kontak sesuai Undang-Undang Perlindungan Data Pribadi (UU No. 27 Tahun 2022).',
    },
    terms: {
      title: 'Ketentuan Penggunaan & Penafian Status — YPNI',
      description: 'Ketentuan penggunaan situs web resmi YAYASAN PENDIDIKAN NUGRAHA INDONESIA dan penafian status satuan pendidikan.',
    },
  },
  en: {
    home: {
      title: 'Nugraha — Yayasan Pendidikan Nugraha Indonesia (YPNI)',
      description: 'Official institutional website of YAYASAN PENDIDIKAN NUGRAHA INDONESIA (YPNI), upholding intergenerational educational stewardship.',
    },
    about: {
      title: 'About YPNI & Founder Stewardship — Yayasan Pendidikan Nugraha Indonesia',
      description: 'Official profile of YAYASAN PENDIDIKAN NUGRAHA INDONESIA (established 2026 in Kabupaten Bandung), founder legacy, and intergenerational continuity.',
    },
    philosophy: {
      title: 'Educational Philosophy, Vision, Mission & Values — YPNI',
      description: 'Locked Institutional Purpose, Vision, five Missions, five Core Values, and high-level educational architecture principles.',
    },
    roadmap: {
      title: 'Education Roadmap — TK to SMA/SMK Nugraha',
      description: 'Transparent current standing of YPNI education units: TK NUGRAHA in preparation and SD–SMK NUGRAHA as future development plans.',
    },
    governance: {
      title: 'Governance, Legal Standing & Accountability — YPNI',
      description: 'Verified legal registration (Deed No. 6, Ministerial Decree AHU, NIB), three statutory organs, and CSR asset stewardship.',
    },
    heritage: {
      title: 'Educational Heritage: BIMBEL ANUGRAH — YPNI',
      description: 'Historical educational provenance of BIMBEL ANUGRAH kept legally distinct from YAYASAN PENDIDIKAN NUGRAHA INDONESIA.',
    },
    support: {
      title: 'CSR Partnerships & Institutional Support — YPNI',
      description: 'Non-transactional institutional partnership and CSR in-kind support inquiries with YAYASAN PENDIDIKAN NUGRAHA INDONESIA.',
    },
    contact: {
      title: 'Official Contact & Channel Verification — YPNI',
      description: 'Verified address, email (info@nugraha.or.id), official WhatsApp, and Instagram of YAYASAN PENDIDIKAN NUGRAHA INDONESIA.',
    },
    privacy: {
      title: 'Privacy Policy (Indonesian PDP Law) — YPNI',
      description: 'Contact data processing notice under Indonesia Personal Data Protection Law (Law No. 27/2022).',
    },
    terms: {
      title: 'Terms of Use & Status Disclaimer — YPNI',
      description: 'Terms of use and unit status transparency notice for the official website of YAYASAN PENDIDIKAN NUGRAHA INDONESIA.',
    },
  },
};
