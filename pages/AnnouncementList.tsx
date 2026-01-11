
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ANNOUNCEMENTS } from '../constants';

const AnnouncementList: React.FC = () => {
  const [filter, setFilter] = useState('Semua');
  const filters = ['Semua', 'PENTING', 'INFO', 'UNDANGAN'];

  const filteredAnn = filter === 'Semua' 
    ? MOCK_ANNOUNCEMENTS 
    : MOCK_ANNOUNCEMENTS.filter(a => a.type === filter);

  return (
    <main className="flex-grow w-full bg-[#f8faf9]">
      <section className="w-full bg-primary text-white pt-12 pb-24 rounded-b-[3rem] px-6 sm:px-10 lg:px-12 text-center">
        <div className="max-w-[1000px] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-2">
            <span className="material-symbols-outlined text-yellow-300 text-sm">campaign</span>
            <span className="text-sm font-bold tracking-wider uppercase">Papan Informasi</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Pengumuman Terkini</h1>
          <p className="text-white/80 text-base md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Informasi resmi, himbauan penting, dan undangan kegiatan untuk seluruh warga Kelurahan Wujil.
          </p>
        </div>
      </section>

      <section className="w-full px-6 sm:px-10 lg:px-12 -mt-16 relative z-10">
        <div className="max-w-[1000px] mx-auto">
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 mb-10">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              <div className="relative w-full lg:w-1/2">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-gray-400 text-2xl">search</span>
                </div>
                <input className="block w-full pl-12 pr-4 py-4 bg-gray-50 border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-base md:text-lg font-medium transition-all" placeholder="Cari pengumuman..." type="text"/>
              </div>
              <div className="w-full lg:w-auto overflow-x-auto scrollbar-hide">
                <div className="flex gap-2 md:gap-3 min-w-max pb-1">
                  {filters.map((f) => (
                    <button 
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-5 py-2.5 rounded-xl font-bold text-sm md:text-base transition-all ${
                        filter === f 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-primary/50'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {filteredAnn.map((ann) => (
              <Link 
                to={`/pengumuman/${ann.id}`} 
                key={ann.id} 
                className="group bg-white rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-1.5 h-full ${
                  ann.type === 'PENTING' ? 'bg-accent-red' : 
                  ann.type === 'UNDANGAN' ? 'bg-blue-500' : 'bg-primary'
                }`}></div>
                <div className={`shrink-0 flex flex-col items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-2xl border shadow-sm group-hover:scale-105 transition-transform ${
                  ann.type === 'PENTING' ? 'bg-red-50 border-red-100 text-accent-red' : 'bg-secondary border-primary/20 text-primary'
                }`}>
                  <span className="text-3xl md:text-4xl font-extrabold tracking-tighter leading-none">{ann.date.split(' ')[0]}</span>
                  <span className="text-xs md:text-sm font-bold uppercase tracking-widest mt-1">{ann.date.split(' ')[1]}</span>
                </div>
                <div className="flex-1 space-y-3 w-full">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border ${
                      ann.type === 'PENTING' ? 'bg-red-100 text-accent-red border-red-200' : 
                      'bg-blue-100 text-primary border-blue-200'
                    }`}>
                      {ann.type}
                    </span>
                    {ann.time && (
                      <span className="text-gray-400 font-medium text-xs md:text-sm flex items-center gap-1">
                        <span className="material-symbols-outlined text-[18px]">schedule</span> {ann.time}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl md:text-3xl font-extrabold text-gray-900 leading-tight group-hover:text-primary transition-colors">
                    {ann.title}
                  </h3>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed line-clamp-2">
                    {ann.excerpt}
                  </p>
                </div>
                <div className="shrink-0 self-end md:self-center">
                  <div className="p-3 rounded-full bg-secondary text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <span className="material-symbols-outlined text-2xl">arrow_forward</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-12 pb-20">
            <button className="flex items-center gap-2 px-8 py-4 rounded-full bg-white border-2 border-primary/20 text-primary font-bold text-lg hover:bg-primary hover:text-white transition-all">
              Muat Lebih Banyak
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AnnouncementList;
