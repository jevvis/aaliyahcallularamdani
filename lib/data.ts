// Data klien: Aaliyah Callula Ramdani. Sumber: CV_AALIYAH_CALLULA_RAMDANI (2).pdf.
// Terjemahan Inggris dan judul antarmuka dibuat oleh pembuat situs dari isi CV.
export type L = { id: string; en: string }
const l = (id: string, en: string): L => ({ id, en })

export const profile = {
  name: 'Aaliyah Callula Ramdani',
  short: 'Aaliyah C.R.',
  degree: l('S1 Administrasi Publik', 'B.A. Public Administration'),
  affiliation: l('Mahasiswa S1 Administrasi Publik, Universitas Katolik Parahyangan', 'Undergraduate Student of Public Administration, Parahyangan Catholic University'),
  year: '2026',
  email: 'callulaaliyah@gmail.com',
  phone: '+62 821-1995-0115',
  phoneLink: '6282119950115',
  instagram: 'aaliyahcllulaa',
  pdfFile: '/Portofolio_Aaliyah_Callula_Ramdani',
  cv: '/CV_Aaliyah_Callula_Ramdani.pdf',
  city: 'Bandung',
  // Foto profil klien (potongan latar) di /public/galeri/profile.png.
  potret: 'profile.png' as string | null,
  potret2: 'profile.png' as string | null,
}

export const ui = {
  nav: [
    ['beranda', l('Beranda', 'Home')],
    ['kemampuan', l('Kemampuan', 'Skills')],
    ['pendidikan', l('Pendidikan', 'Education')],
    ['pengalaman', l('Pengalaman', 'Experience')],
    ['organisasi', l('Organisasi', 'Organization')],
    ['kontak', l('Kontak', 'Contact')],
  ] as [string, L][],
  cover: l('PORTOFOLIO', 'PORTFOLIO'),
  coverLabel: l('Portofolio', 'Portfolio'),
  start: l('Mulai di sini', 'Start here'),
  skillsTitle: l('KEMAMPUAN SAYA :', 'MY CAPABILITIES :'),
  summary: l('Profil Singkat :', 'Short Profile :'),
  soft: l('Kemampuan Personal :', 'Personal Skills :'),
  hard: l('Kemampuan Teknis :', 'Technical Skills :'),
  langs: l('Bahasa :', 'Languages :'),
  eduTitle: l('PENDIDIKAN', 'EDUCATION'),
  eduRange: l('2020 – Sekarang', '2020 – Present'),
  expTitle: l('PENGALAMAN', 'EXPERIENCE'),
  orgTitle: l('ORGANISASI', 'ORGANIZATION'),
  contrib: l('Kontribusi Yang Saya Berikan :', 'My Contribution :'),
  orgLabel: l('Pengalaman Organisasi :', 'Organization Experience :'),
  expLabel: l('Pengalaman Kerja :', 'Work Experience :'),
  contactTitle: l('Hubungi Saya :', 'Contact Me :'),
  thanks: l('TERIMA KASIH', 'THANK YOU'),
  thanksNote: l('Terima kasih sudah meluangkan waktu melihat portofolio ini.', 'Thank you for taking the time to view this portfolio.'),
  pdf: l('Unduh PDF', 'Download PDF'),
  cv: l('Unduh CV', 'Download CV'),
  gpa: l('IPK', 'GPA'),
  roleIcon: l('Ikon instansi', 'Organization icon'),
}

export const summary = l(
  'Mahasiswa S1 Administrasi Publik Universitas Katolik Parahyangan dengan pengalaman di bidang Sales & Marketing, ticketing, serta koordinasi kegiatan. Memiliki keterampilan dalam komunikasi, penawaran produk, negosiasi, dan koordinasi dengan berbagai pihak. Berkomitmen mengembangkan karier di bidang Business Development, Sales & Marketing, Management Trainee, maupun operasional perusahaan.',
  'Undergraduate student of Public Administration at Parahyangan Catholic University with experience in sales and marketing, ticketing, and event coordination. Skilled in communication, product offering, negotiation, and coordination with various parties. Committed to building a career in Business Development, Sales & Marketing, Management Trainee, or company operations.',
)

export const soft = [
  l('Komunikasi', 'Communication'),
  l('Kerja Sama Tim', 'Teamwork'),
  l('Kepemimpinan', 'Leadership'),
  l('Koordinasi', 'Coordination'),
  l('Ketelitian', 'Attention to detail'),
  l('Adaptif', 'Adaptable'),
  l('Manajemen Waktu', 'Time management'),
]

export const hard = [
  l('Administrasi Perkantoran', 'Office administration'),
  l('Pengelolaan Dokumen dan Arsip', 'Document and archive management'),
  l('Surat Menyurat', 'Correspondence'),
  l('Penyusunan Laporan', 'Report writing'),
  l('Pelayanan Publik', 'Public service'),
  l('Pemahaman Kebijakan Publik', 'Public policy understanding'),
  l('Pemasaran', 'Marketing'),
  l('Penjualan', 'Sales'),
  l('Penyusunan Proposal', 'Proposal writing'),
  l('Negosiasi Kerja Sama', 'Partnership negotiation'),
  l('Koordinasi Tim', 'Team coordination'),
]

export const languages = [
  l('Indonesia (Native)', 'Indonesian (Native)'),
  l('English (Basic)', 'English (Basic)'),
]

export const education: { title: L; campus: string; period: string; gpa?: string }[] = [
  {
    title: l('S1 ADMINISTRASI PUBLIK', 'B.A. PUBLIC ADMINISTRATION'),
    campus: 'Universitas Katolik Parahyangan',
    period: '2023 | Sekarang',
      gpa: '3,02 / 4,00',
  },
  {
    title: l('ILMU PENGETAHUAN ALAM (IPA)', 'NATURAL SCIENCES (IPA)'),
    campus: 'SMA Negeri 2 Bandung',
    period: '2020 | 2023',
  },
]

export type Sub = { role: L; points: L[] }
export type Item = {
  tag?: L
  role: L
  org: string
  meta: string
  points: L[]
  subs?: Sub[]
  photos: string[]
}

export const experience: Item[] = [
  {
    role: l('Magang — Sales & Marketing', 'Intern — Sales & Marketing'),
    org: 'PT Maicih Inti Sinergi',
    meta: 'Juli – Agustus 2022',
    points: [
      l('Melaksanakan kegiatan pemasaran produk perusahaan sesuai arahan tim sebagai upaya memperkenalkan produk kepada calon konsumen.', 'Carried out the company’s product marketing activities as directed by the team to introduce products to potential customers.'),
      l('Mendukung pencapaian target penjualan melalui keterlibatan dalam aktivitas penawaran produk selama periode magang di perusahaan.', 'Supported sales targets by taking part in product offering activities throughout the internship.'),
      l('Mempelajari penerapan kegiatan sales dan marketing secara langsung, mulai dari pengenalan produk hingga upaya mendorong penjualan.', 'Learned sales and marketing practice first-hand, from product introduction to driving sales.'),
    ],
    photos: ['exp-1', 'exp-2', 'exp-3'],
  },
  {
    role: l('Ticketing Staff (Freelance)', 'Ticketing Staff (Freelance)'),
    org: 'Freelance Ticketing Concert',
    meta: 'Mei 2026 – Sekarang',
    points: [
      l('Mengoordinasikan proses pemesanan tiket konser bersama anggota tim agar setiap permintaan dapat ditangani secara tertib dan tepat waktu.', 'Coordinated concert ticket orders with team members so that every request was handled in an orderly and timely way.'),
      l('Bekerja sama dalam tim untuk membagi tugas dan menyampaikan perkembangan pemesanan sehingga informasi antaranggota tetap selaras.', 'Worked with the team to divide tasks and share order progress so that information stayed aligned among members.'),
      l('Memperhatikan ketelitian data pemesanan dalam setiap proses guna meminimalkan kekeliruan sebelum tiket dipesan maupun dikonfirmasi.', 'Kept booking data accurate at every step to minimize errors before tickets were booked or confirmed.'),
      l('Menjalin komunikasi dengan anggota tim selama proses pemesanan agar kendala yang muncul dapat segera dibahas dan diselesaikan bersama.', 'Kept in touch with team members during ordering so that issues could be discussed and solved together right away.'),
    ],
    photos: [],
  },
]

export const organization: Item[] = [
  {
    role: l('Ketua Kelompok Mahasiswa Baru', 'Head of a New Student Group'),
    org: 'Himpunan Program Studi Administrasi Publik',
    meta: '2024',
    points: [
      l('Mendampingi dan mengoordinasikan kelompok mahasiswa baru agar dapat mengikuti setiap rangkaian kegiatan dengan tertib dan terarah.', 'Guided and coordinated a group of new students so they could follow every activity in an orderly and focused way.'),
    ],
    subs: [
      {
        role: l('Tim Flooring', 'Flooring Team'),
        points: [l('Mengarahkan mahasiswa baru dari awal hingga akhir acara sehingga perpindahan antarsesi berlangsung sesuai susunan kegiatan.', 'Directed new students from start to finish so that moves between sessions followed the event schedule.')],
      },
    ],
    photos: ['org-1'],
  },
  {
    role: l('Tim Sponsorship (2023)', 'Sponsorship Team (2023)'),
    org: 'Kepanitiaan F2WL',
    meta: '2021 – 2023',
    points: [
      l('Mengajukan proposal kerja sama kepada perusahaan serta melakukan negosiasi untuk memperoleh dukungan sponsorship bagi acara.', 'Submitted partnership proposals to companies and negotiated to secure sponsorship for the event.'),
    ],
    subs: [
      {
        role: l('Tim Flooring (2022)', 'Flooring Team (2022)'),
        points: [l('Memberikan pengarahan kepada massa selama acara berlangsung guna menjaga ketertiban dan kelancaran pergerakan pengunjung.', 'Guided the crowd during the event to keep order and smooth visitor movement.')],
      },
      {
        role: l('Liaison Officer (LO) Artis (2021 – 2022)', 'Artist Liaison Officer (LO) (2021 – 2022)'),
        points: [
          l('Mendampingi artis dan alumni selama kegiatan serta menjadi penghubung dengan panitia agar kebutuhan tamu dapat tersampaikan.', 'Accompanied artists and alumni during the event and acted as the link to the committee so guests’ needs were conveyed.'),
          l('Menyampaikan informasi jadwal kepada artis dan alumni agar kehadiran mereka selaras dengan susunan acara.', 'Passed schedule information to artists and alumni so their attendance matched the program.'),
        ],
      },
    ],
    photos: ['org-2', 'org-3', 'org-4'],
  },
]
