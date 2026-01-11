
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_NEWS } from '../constants';

const NewsDetail: React.FC = () => {
  const { id } = useParams();
  const news = MOCK_NEWS.find(n => n.id === id);

  if (!news) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">Berita Tidak Ditemukan</h1>
          <Link to="/berita" className="text-primary hover:underline">Kembali ke Arsip Berita</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="flex-grow w-full max-w-[900px] mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-wrap items-center gap-2 mb-6 text-sm">
        <Link to="/" className="text-gray-500 hover:text-primary font-medium">Beranda</Link>
        <span className="material-symbols-outlined text-gray-400 text-base">chevron_right</span>
        <Link to="/berita" className="text-gray-500 hover:text-primary font-medium">Berita</Link>
        <span className="material-symbols-outlined text-gray-400 text-base">chevron_right</span>
        <span className="text-primary font-semibold">Detail Berita</span>
      </div>

      <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="w-full relative group">
          <div className="w-full h-[300px] md:h-[400px] bg-gray-200 relative overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${news.imageUrl}')` }}
            ></div>
          </div>
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
            <span className="material-symbols-outlined text-gray-500 text-lg">photo_camera</span>
            <p className="text-xs md:text-sm text-gray-600 font-medium">Foto: Dokumentasi Kegiatan Kelurahan Wujil</p>
          </div>
        </div>

        <div className="px-6 md:px-10 py-8 md:py-10">
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-100 uppercase tracking-wide">
              {news.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#111815] leading-[1.2] mb-6">
            {news.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pb-8 mb-8 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-gray-200 overflow-hidden">
                <img 
                  alt="Admin" 
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbZXai3r6e_b3rQYMdElPWYRaiYIXwYbcNKNt9ZlUb2ZnJHwYMi7TM6lY-tVUiNsNvaOfl5qYVF3LwpUJQWI_80rzlriQSA16BhpOdO0_8fB5jqCoDuYvzDX0fZjIiUb1_uW1_-rkK9_lD7qKzdhbKJfKlKXsVjHf4eaK_mPDkJPysDbZOnTv8rdQC7s603OJZBiFFeCvflqvcUMDu_q3gsDY_vHgVCzxHiXET5eS-XKQlkMIoHdb87dDhmXe6g11IuSOyPr4Camc6"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900">{news.author}</span>
                <span className="text-xs text-gray-500">Penulis</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="material-symbols-outlined text-lg">calendar_today</span>
              <span>{news.date}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="material-symbols-outlined text-lg">visibility</span>
              <span>{news.views} Pembaca</span>
            </div>
          </div>

          <div className="text-gray-800 text-lg md:text-xl leading-relaxed space-y-8">
            <p>
              <strong className="text-primary">{news.category}, {news.date}</strong> – {news.excerpt}
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <div className="bg-green-50 border-l-4 border-primary p-6 my-8 rounded-r-lg">
              <p className="italic text-gray-700 font-medium text-xl leading-relaxed">
                "Kami berkomitmen untuk terus meningkatkan pelayanan masyarakat melalui berbagai program inovatif. Partisipasi warga sangat kami harapkan demi kemajuan bersama."
              </p>
              <p className="mt-4 text-sm font-bold text-primary">— Lurah Wujil</p>
            </div>
            <p>
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start gap-3 w-full md:w-auto">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Bagikan Artikel</span>
              <div className="flex gap-3">
                <button className="size-10 flex items-center justify-center rounded-full bg-[#25D366] text-white hover:opacity-90"><span className="material-symbols-outlined">share</span></button>
                <button className="size-10 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-90"><span className="material-symbols-outlined">facebook</span></button>
                <button className="size-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"><span className="material-symbols-outlined">link</span></button>
              </div>
            </div>
            <Link to="/berita" className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all font-bold text-sm uppercase tracking-wide">
              <span className="material-symbols-outlined">arrow_back</span>
              Kembali ke Berita
            </Link>
          </div>
        </div>
      </article>

      <section className="mt-12 mb-8">
        <h3 className="text-xl font-bold text-[#111815] mb-6 pl-2 border-l-4 border-primary">Berita Lainnya</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_NEWS.filter(n => n.id !== id).slice(0, 2).map((item) => (
            <Link to={`/berita/${item.id}`} key={item.id} className="group flex gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-200">
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${item.imageUrl}')` }}
                ></div>
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-xs font-bold text-primary mb-1">{item.category}</span>
                <h4 className="text-base font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors">{item.title}</h4>
                <span className="text-xs text-gray-500 mt-2">{item.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default NewsDetail;
