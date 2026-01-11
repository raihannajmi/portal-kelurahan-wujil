
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_NEWS, MOCK_ANNOUNCEMENTS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="w-full px-6 sm:px-10 lg:px-12 py-6 md:py-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="relative w-full rounded-[2rem] md:rounded-3xl overflow-hidden bg-secondary min-h-[450px] md:min-h-[600px] flex items-center">
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent z-10 hidden md:block"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent z-10 md:hidden"></div>
              <div 
                className="w-full h-full bg-cover bg-right md:bg-right bg-no-repeat" 
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDitg47dIGRwUuZp0R8I0n6KvvS9yptwHRuAnzSbEEGzCcPUszcVAESb1Ku-EiyD5_puz7u5m6u0w5SNjariiZxqzrMvQ492BWgRQPAiFClJrXWZ2zXLmn7d4vIC9u0JxEN6j-ObQmMwX7dTzF0GeRr1yLwQ1H8KjlonJ-DDk3vRhtz38RWf__6bsTZPXxo2kGohKwUOuy--lc1_wC54BI09jXi19n_QNgEqEJzRnK6x6YePXyPMTE6KBmVDIuoyqreGErFRfglzESO')` }}
              ></div>
            </div>
            <div className="relative z-20 w-full max-w-3xl p-8 md:p-16 flex flex-col gap-6 md:gap-8 mt-auto md:mt-0">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full w-fit">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-primary text-xs md:text-sm font-bold uppercase tracking-wider">Portal Resmi</span>
              </div>
              <h1 className="text-primary text-3xl md:text-6xl font-extrabold leading-[1.1] tracking-tight">
                Selamat Datang di <br/>
                <span className="text-primary-dark">Kelurahan Wujil</span>
              </h1>
              <p className="text-gray-700 text-base md:text-xl font-medium leading-relaxed max-w-xl">
                Mewujudkan pelayanan publik yang prima, transparan, dan harmonis. Kami siap melayani kebutuhan administrasi dan informasi seluruh warga dengan sepenuh hati.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="flex items-center justify-center rounded-full h-12 md:h-14 px-6 md:px-8 bg-primary text-white text-base md:text-lg font-bold hover:bg-primary-dark hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                  Kontak Kami
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="w-full px-6 sm:px-10 lg:px-12 py-16">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-primary text-3xl md:text-4xl font-bold tracking-tight mb-2">Berita Utama</h2>
              <p className="text-gray-500 text-lg">Kabar terkini dan kegiatan seputar Kelurahan Wujil</p>
            </div>
            <Link to="/berita" className="group flex items-center gap-1 text-primary font-bold text-lg hover:underline decoration-2 underline-offset-4">
              Lihat Semua Berita
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_NEWS.slice(0, 3).map((news) => (
              <Link to={`/berita/${news.id}`} key={news.id} className="group relative overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100">
                <div className="h-56 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url('${news.imageUrl}')` }}
                  ></div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-gray-500">{news.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span className="text-xs font-bold text-primary">{news.category}</span>
                  </div>
                  <h3 className="text-primary text-xl font-bold leading-tight mb-2 group-hover:text-primary-dark">{news.title}</h3>
                  <p className="text-gray-600 text-base line-clamp-3">{news.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Message from Lurah & Announcements */}
      <section className="w-full bg-secondary px-6 sm:px-10 lg:px-12 py-20 rounded-t-[3rem]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">format_quote</span>
              <span className="text-primary font-bold uppercase tracking-wider">Sambutan Lurah</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#111815] mb-8 leading-tight">
              Membangun Wujil yang <span className="text-primary">Nyaman</span>, <span className="text-primary">Aman</span>, dan <span className="text-primary">Sejahtera</span>.
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
              <div className="shrink-0 relative self-center sm:self-start">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img 
                    alt="Bpk. Santoso, S.Sos" 
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfTualyf6l69dNjs_2Ca-JZ41rnIyQ9KaAZkQeCb8Q8s2ZJWUoW9_d1kApuZOWb9IIKLgQibO1SKvX99wkAGDzrQYMfI690VyGRwYJcYbqGLSfGjWJJ92MW8I-Qt9jbt8an4ZQr12KYyX1y3y1nVJ_UhoLnUpdOFczCuTzQzmd9LQxfIcDzoHi6-lyW0ImVQ1PyS_5IhtUV9hVm_rvbK01vcH2U2m4yrw8zNhPoyVqfu0XxgQgPy-n33NrjHKqu5NDtukWn7c0xeZW"
                  />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold shadow-md whitespace-nowrap">
                  Bpk. Santoso, S.Sos
                </div>
              </div>
              <div className="flex flex-col gap-4 text-center sm:text-left">
                <p className="text-lg text-gray-700 leading-relaxed italic">
                  "Selamat datang di website resmi Kelurahan Wujil. Kami berkomitmen untuk memberikan pelayanan terbaik bagi seluruh warga. Mari kita jaga kebersihan, keamanan, dan kerukunan lingkungan kita bersama-sama."
                </p>
                <div className="w-fit mx-auto sm:mx-0">
                  <Link to="/profil" className="text-primary font-bold text-lg hover:underline decoration-2 underline-offset-4">
                    Selengkapnya
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 text-yellow-700 rounded-lg">
                  <span className="material-symbols-outlined">campaign</span>
                </div>
                <h3 className="text-2xl font-bold text-[#111815]">Pengumuman</h3>
              </div>
              <Link to="/pengumuman" className="text-sm font-bold text-gray-500 hover:text-primary">Lihat Semua</Link>
            </div>
            <div className="flex flex-col gap-4">
              {MOCK_ANNOUNCEMENTS.map((ann) => (
                <Link to={`/pengumuman/${ann.id}`} key={ann.id} className={`flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                  ann.type === 'PENTING' ? 'bg-red-50 border-red-100 hover:shadow-md' : 'bg-gray-50 hover:bg-white hover:shadow-md border-transparent hover:border-gray-100'
                }`}>
                  <div className="shrink-0 flex sm:flex-col items-center sm:items-start gap-2">
                    <span className={`${
                      ann.type === 'PENTING' ? 'bg-accent-red' : 'bg-primary/20 text-primary'
                    } text-white text-[10px] font-black px-2 py-1 rounded-full tracking-wider uppercase`}>
                      {ann.type}
                    </span>
                    <span className="text-sm font-bold text-gray-500 whitespace-nowrap">{ann.date}</span>
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold text-[#111815] leading-tight mb-1 hover:text-primary transition-colors line-clamp-1`}>{ann.title}</h4>
                    <p className="text-gray-600 text-sm line-clamp-2">{ann.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Aspiration Form */}
      <section className="w-full px-6 sm:px-10 lg:px-12 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary font-bold tracking-widest text-sm uppercase mb-2">Suara Warga</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#111815] mb-4">Form Aspirasi Masyarakat</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Partisipasi Anda sangat berharga. Sampaikan kritik, saran, atau masukan untuk pembangunan Kelurahan Wujil yang lebih baik.</p>
          </div>
          <div className="bg-secondary rounded-3xl p-8 md:p-12 shadow-sm border border-[#eaf0ed]">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Nama Lengkap</label>
                  <input className="w-full px-6 py-4 rounded-xl border-gray-200 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg placeholder-gray-400" placeholder="Masukkan nama anda" type="text"/>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Nomor WhatsApp / Email</label>
                  <input className="w-full px-6 py-4 rounded-xl border-gray-200 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg placeholder-gray-400" placeholder="08xxxxxxxxxx" type="text"/>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Kategori Aspirasi</label>
                <div className="relative">
                  <select className="w-full px-6 py-4 rounded-xl border-gray-200 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg appearance-none">
                    <option>Pembangunan Infrastruktur</option>
                    <option>Pelayanan Administrasi</option>
                    <option>Kebersihan & Lingkungan</option>
                    <option>Keamanan & Ketertiban</option>
                    <option>Lainnya</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">expand_more</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Isi Aspirasi</label>
                <textarea className="w-full px-6 py-4 rounded-xl border-gray-200 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg placeholder-gray-400" placeholder="Tuliskan aspirasi anda secara detail..." rows={5}></textarea>
              </div>
              <div className="pt-4">
                <button className="w-full py-4 md:py-5 rounded-xl bg-primary text-white text-lg md:text-xl font-bold hover:bg-primary-dark hover:shadow-lg hover:-translate-y-1 transition-all duration-200 shadow-md flex justify-center items-center gap-2">
                  <span className="material-symbols-outlined">send</span>
                  Kirim Aspirasi
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
