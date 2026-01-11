
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_ANNOUNCEMENTS } from '../constants';

const AnnouncementDetail: React.FC = () => {
  const { id } = useParams();
  const ann = MOCK_ANNOUNCEMENTS.find(a => a.id === id);

  if (!ann) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">Pengumuman Tidak Ditemukan</h1>
          <Link to="/pengumuman" className="text-primary hover:underline">Kembali ke Pengumuman</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="flex-1 px-4 py-6 md:px-10 md:py-10 bg-background-light min-h-screen">
      <div className="mx-auto flex max-w-[960px] flex-col gap-6">
        <div className="flex items-center gap-2">
          <Link to="/pengumuman" className="group flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
            Kembali ke Pengumuman
          </Link>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-900/5">
          <div className="relative w-full border-b border-[#e7ebf3] p-6 md:p-10">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white opacity-50"></div>
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${
                  ann.type === 'PENTING' ? 'bg-red-100 text-red-700 ring-red-600/10' : 'bg-blue-100 text-primary ring-blue-600/10'
                }`}>
                  {ann.type}
                </span>
                <button className="hidden sm:flex items-center gap-2 rounded-lg bg-white border border-[#e7ebf3] px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">share</span>
                  Bagikan
                </button>
              </div>
              <h1 className="text-3xl font-black leading-tight tracking-tight text-[#0d121b] md:text-4xl lg:max-w-[80%]">
                {ann.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                  <span>Diposting pada {ann.date} Oktober 2023</span>
                </div>
                <span className="hidden sm:block">•</span>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">visibility</span>
                  <span>Dilihat 1.245 kali</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-b border-[#e7ebf3] bg-gray-50/50 p-6 sm:grid-cols-3 md:p-8">
            <div className="flex items-start gap-4 sm:flex-col sm:items-start sm:gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-primary">
                <span className="material-symbols-outlined text-[24px]">schedule</span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Waktu</h3>
                <p className="mt-1 text-base font-semibold text-[#0d121b]">{ann.time || '08:00 - 12:00 WIB'}</p>
                <p className="text-sm text-gray-500">Senin - Jumat</p>
              </div>
            </div>
            <div className="flex items-start gap-4 sm:flex-col sm:items-start sm:gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-primary">
                <span className="material-symbols-outlined text-[24px]">location_on</span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Lokasi</h3>
                <p className="mt-1 text-base font-semibold text-[#0d121b]">{ann.location || 'Balai Kelurahan Wujil'}</p>
                <a className="text-sm font-medium text-primary hover:underline" href="#">Lihat di Peta</a>
              </div>
            </div>
            <div className="flex items-start gap-4 sm:flex-col sm:items-start sm:gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-primary">
                <span className="material-symbols-outlined text-[24px]">group</span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Peserta</h3>
                <p className="mt-1 text-base font-semibold text-[#0d121b]">Seluruh Warga</p>
                <p className="text-sm text-gray-500">Membawa Identitas Diri</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8 p-6 md:p-10">
            <div className="rich-text text-base leading-relaxed text-gray-700 space-y-4">
              <p>{ann.content}</p>
              <p>
                Pemerintah Kelurahan Wujil berkomitmen untuk memberikan pelayanan terbaik bagi seluruh warga. Dimohon untuk segera mendaftarkan diri atau datang langsung ke lokasi sesuai jadwal yang telah ditentukan.
              </p>
              <h3 className="text-xl font-bold text-[#0d121b] mt-6 mb-2">Persyaratan Wajib:</h3>
              <ul className="list-disc pl-5 space-y-2 marker:text-primary">
                <li>Membawa KTP asli (Domisili Kelurahan Wujil).</li>
                <li>Menunjukkan dokumen pendukung yang diperlukan.</li>
                <li>Dalam kondisi sehat.</li>
                <li>Mematuhi protokol kesehatan selama di lokasi.</li>
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[#e7ebf3] bg-[#f8f9fc] p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-[#0d121b]">
                <span className="material-symbols-outlined text-primary">folder_open</span>
                Dokumen Lampiran
              </h3>
              <div className="flex flex-col gap-4 rounded-lg bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded bg-red-50 text-red-600">
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-[#0d121b]">Detail_Pengumuman.pdf</span>
                    <span className="text-xs text-gray-500">2.4 MB • PDF Document</span>
                  </div>
                </div>
                <button className="flex items-center justify-center gap-2 rounded-lg bg-[#e7ebf3] px-4 py-2 text-sm font-bold text-[#0d121b] transition-colors hover:bg-gray-200">
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  Unduh
                </button>
              </div>
            </div>

            <div className="border-t border-[#e7ebf3] pt-6 mt-2">
              <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Punya Pertanyaan?</h4>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-sm text-[#0d121b]">
                  <span className="material-symbols-outlined text-[20px] text-primary">call</span>
                  <span>(0298) 522xxx (Kantor Kelurahan)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0d121b]">
                  <span className="material-symbols-outlined text-[20px] text-primary">mail</span>
                  <span>layanan@wujil.go.id</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AnnouncementDetail;
