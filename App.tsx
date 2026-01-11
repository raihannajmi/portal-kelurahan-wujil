
import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import NewsList from './pages/NewsList';
import NewsDetail from './pages/NewsDetail';
import AnnouncementList from './pages/AnnouncementList';
import AnnouncementDetail from './pages/AnnouncementDetail';

// Wrapper to ensure scroll to top on navigation
const ScrollToTop = () => {
  const { pathname } = window.location;
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/berita" element={<NewsList />} />
            <Route path="/berita/:id" element={<NewsDetail />} />
            <Route path="/pengumuman" element={<AnnouncementList />} />
            <Route path="/pengumuman/:id" element={<AnnouncementDetail />} />
            <Route path="*" element={<Home />} /> {/* Fallback */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
