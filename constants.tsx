
import { NewsItem, AnnouncementItem } from './types';

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Penyaluran Bantuan Sosial Tahap 3 Berjalan Lancar',
    category: 'Sosial',
    date: '26 Oktober 2023',
    excerpt: 'Warga antusias mengikuti prosedur pembagian bantuan yang dilaksanakan di Balai Kelurahan dengan protokol kesehatan yang baik.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuoBGSQYe9xvoeqCfG3nqs-V5WUS3fhDOcy07ffK3sqKETQzZKQmpJDJ3Xo4lJfxLNWbTq3PyK8NsjLbKunK7VUyzTFn3SDXtWVaxswz-K6VzY7O-L46jazDq4mtk1cjWTUvfK0yQ5oGux6alTpb9_55tGqn0bc5gS2U-8tXTlobX063mkLJ1Ec5BN3s8yIGEeJZQfaEP0Q3-iCQpwzJUsl3MdQEkr99MpgdTV3FcSI5i0yMAF9F9N12TVO4ekjbslyR-ZNddqSgyM',
    author: 'Admin Kelurahan',
    views: '1.2k'
  },
  {
    id: '2',
    title: 'Pelatihan Digital Marketing untuk UMKM Warga',
    category: 'Ekonomi',
    date: '24 Oktober 2023',
    excerpt: 'Meningkatkan ekonomi kreatif warga melalui workshop pemasaran digital yang diikuti oleh 50 pelaku usaha mikro di Kelurahan Wujil.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV_gcOodXD2nhvxclpfSFYACmAJIoBmWqfRg1z6h_d2GoxXN-o0PTMpLFjIFAoID7en_kDFA6moAoazIppsWoyKZZdGv0Lfaj_ThUa4qqsp_ayDYXo-uEpM_uJGPAcimGV0VvjdgN-zCbZvW5MxlZLLdLdrSjlIRH5UrciFNPFYDQmnKjiwctndpRe7FzaoCh2HcbIFN4q6Q0lIvc-EleXrfXvIas1T_K0Mnaet2Qo2__GyyQT4KQabVqdKF8mct1BDgot-MyLDzIm',
    author: 'Admin Kelurahan',
    views: '850'
  },
  {
    id: '3',
    title: 'Jadwal Posyandu Balita & Ibu Hamil RW 02',
    category: 'Kesehatan',
    date: '22 Oktober 2023',
    excerpt: 'Pemeriksaan kesehatan rutin, pemberian vitamin, dan imunisasi lengkap untuk menjaga tumbuh kembang anak-anak.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJv55icTz6egBr9EwhMtQcc5vaFMjiH8veZ1R0UBoXH4WKO5XVN5Zl0Qrka3aucaEsvlVPULVdAhLg_9sVIA32Z7VqA6oE5rzcZ08vtHhnvpsMtiIQjlyElzKyx57zR7UExTaNJ6zkVUhe_2sQJL5_hycaDGu5he9KQv1CeJvdFCECJtJ8vDc3EtbHsSwrSkWDyEEbD9F9v_hyPj5v36FcldS2sxS7bHnmIxu_nKGOHk8ch_bbptvfWNsuDitVQ2QHdRm1uJziMMjV',
    author: 'Admin Kelurahan',
    views: '2.1k'
  },
  {
    id: '4',
    title: 'Gerakan Penghijauan Lingkungan Desa',
    category: 'Pembangunan',
    date: '20 Oktober 2023',
    excerpt: 'Bersama karang taruna dan warga setempat menanam 1000 pohon untuk menciptakan lingkungan yang lebih asri.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3HwP7m8iGhsmbHRdspNOnxraTarTFbxP6P_ez5V3fooeWwc0Rnfd3UMbJRXsZjoorSYU7i8F-zNMOagPSblNLN3ggA2X0gZQeiaIeCOgcHty0WqMwrj7SIFKaRYLgrE0I8k1lHQj5xijmbMCSf29pSU2FIi_XE7n7U3fTETX9cqYWUwdup-xseL-edNdJK26pAU20dPmaaOhttHTMHK4XeZKhjg1o9NbZJJe6oMIU5QK_EbYZUBfAcVl1ieoUm-83-aehu4TrN3aQ',
    author: 'Admin Kelurahan',
    views: '540'
  }
];

export const MOCK_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Perubahan Jadwal Layanan E-KTP',
    type: 'PENTING',
    date: '25 Okt',
    time: '10:00 WIB',
    location: 'Kantor Kelurahan Wujil',
    excerpt: 'Layanan E-KTP hari Jumat ditiadakan, dialihkan ke hari Sabtu pukul 08.00 WIB.',
    content: 'Layanan perekaman dan pencetakan E-KTP pada hari Jumat ditiadakan sementara untuk pemeliharaan sistem. Layanan dialihkan ke hari Sabtu pukul 08.00 - 12.00 WIB di Kantor Kelurahan.'
  },
  {
    id: 'ann-2',
    title: 'Kerja Bakti RW 05',
    type: 'INFO',
    date: '23 Okt',
    excerpt: 'Diharapkan kehadiran seluruh warga RW 05 untuk kerja bakti membersihkan saluran air.',
    content: 'Mengundang seluruh warga RW 05 untuk berpartisipasi dalam kegiatan kerja bakti membersihkan saluran air dan lingkungan sekitar untuk mengantisipasi musim hujan.'
  },
  {
    id: 'ann-3',
    title: 'Rapat Musrenbangkel',
    type: 'UNDANGAN',
    date: '20 Okt',
    time: '09:00 WIB',
    location: 'Aula Balai Desa',
    excerpt: 'Rapat perencanaan pembangunan kelurahan tahun 2024 di Aula Balai Desa.',
    content: 'Mengundang Bapak/Ibu Tokoh Masyarakat dan Ketua RT/RW untuk menghadiri Musrenbangkel penyusunan RKP Desa tahun anggaran 2024.'
  }
];
