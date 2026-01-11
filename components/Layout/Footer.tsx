
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1e4a36] text-white pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-full bg-white text-primary">
                <span className="material-symbols-outlined">local_florist</span>
              </div>
              <h2 className="text-xl font-bold">Kelurahan Wujil</h2>
            </div>
            <p className="text-white/70 leading-relaxed">
              Jl. Raya Wujil No. 45, Kecamatan Bergas, Kabupaten Semarang, Jawa Tengah.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"><span className="material-symbols-outlined text-sm">social_leaderboard</span></a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"><span className="material-symbols-outlined text-sm">mail</span></a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"><span className="material-symbols-outlined text-sm">call</span></a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Jelajahi</h3>
            <ul className="flex flex-col gap-3 text-white/70">
              <li><a className="hover:text-white transition-colors" href="#">Beranda</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Profil Wilayah</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Struktur Organisasi</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Potensi Desa</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Informasi Publik</h3>
            <ul className="flex flex-col gap-3 text-white/70">
              <li><a className="hover:text-white transition-colors" href="#">Pembuatan KTP/KK</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Surat Keterangan</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Pengaduan Warga</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Jadwal Posyandu</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Kontak Darurat</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-red-400">local_police</span>
                <div>
                  <span className="block text-sm text-white/50">Polsek Bergas</span>
                  <span className="text-lg font-bold">(0298) 522xxx</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-red-400">ambulance</span>
                <div>
                  <span className="block text-sm text-white/50">Puskesmas Bergas</span>
                  <span className="text-lg font-bold">(0298) 523xxx</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© 2023 Pemerintah Kelurahan Wujil. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-white transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
