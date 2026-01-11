
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_NEWS } from '../constants';

const NewsList: React.FC = () => {
  const [filter, setFilter] = useState('Semua');
  const categories = ['Semua', 'Sosial', 'Ekonomi', 'Kesehatan', 'Pembangunan', 'Pengumuman'];

  const filteredNews = filter === 'Semua' 
    ? MOCK_NEWS 
    : MOCK_NEWS.filter(news => news.category === filter);

  return (
    <main className="flex-grow w-full pb-20">
      <section className="w-full bg-white border-b border-[#eaf0ed] pt-12 pb-8 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1000px] mx-auto flex flex-col items-center text-center gap-8">
          <div className="space-y-4">
            <span className="inline-block py-1 px-4 rounded-full bg-secondary text-primary text-sm font-bold tracking-wider uppercase">Portal Informasi</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">Arsip Berita & Kegiatan</h1>
            <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">Temukan informasi terkini, agenda kegiatan, dan pengumuman resmi dari Kelurahan Wujil.</p>
          </div>
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-gray-400 text-2xl">search</span>
            </div>
            <input className="block w-full pl-14 pr-24 py-4 rounded-full border-2 border-gray-100 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg shadow-sm transition-all" placeholder="Cari berita..." type="text"/>
            <button className="absolute right-2 top-2 bottom-2 bg-primary hover:bg-primary-dark text-white px-6 rounded-full font-bold transition-colors hidden sm:block">
              Cari
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm md:text-base font-bold transition-all duration-200 border-2 ${
                  filter === cat 
                    ? 'bg-primary text-white border-transparent shadow-md' 
                    : 'bg-white text-gray-600 border-gray-100 hover:border-primary/30 hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-6 sm:px-10 lg:px-12 py-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <Link to={`/berita/${news.id}`} key={news.id} className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                <div className="relative h-56 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                    style={{ backgroundImage: `url('${news.imageUrl}')` }}
                  ></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-primary text-xs font-bold uppercase tracking-wide shadow-sm">
                      {news.category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-500 font-medium">
                    <span className="material-symbols-outlined text-lg">calendar_today</span>
                    {news.date}
                  </div>
                  <h3 className="text-xl font-bold text-[#111815] mb-3 leading-snug group-hover:text-primary transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-3 mb-6 flex-1">
                    {news.excerpt}
                  </p>
                  <div className="inline-flex items-center text-primary font-bold hover:underline decoration-2 underline-offset-4">
                    Selengkapnya <span className="material-symbols-outlined ml-1 text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <nav aria-label="Pagination" className="flex items-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white font-bold shadow-md">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </nav>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NewsList;
