import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ArticlePage from './pages/Article';
import Category from './pages/Category';
import About from './pages/About';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#0C0C0C] text-[#F7F3EC] selection:bg-[#C9A84C] selection:text-[#0C0C0C]">
        {/* Editorial Navigation */}
        <Navbar />

        {/* Dynamic Page Stage */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/article/:slug" element={<ArticlePage />} />
            <Route path="/categories" element={<Category />} />
            <Route path="/a-propos" element={<About />} />
            {/* Catch-all redirected to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Brand Footer */}
        <Footer />
      </div>
    </Router>
  );
}
