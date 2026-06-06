import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { LayoutGrid, Filter, Calendar, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ArticleCard from '../components/ArticleCard';
import { Article } from '../types';
import { fallbackArticles } from '../data';

export default function Category() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('type') || 'Tous';

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    async function loadArticles() {
      try {
        setLoading(true);
        const res = await fetch('/api/articles');
        if (res.ok) {
          const json = await res.json();
          setArticles(json.data || fallbackArticles);
        } else {
          setArticles(fallbackArticles);
        }
      } catch (err) {
        console.warn("Using offline fallbacks for category lists:", err);
        setArticles(fallbackArticles);
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, []);

  // Sync category state with query parameter
  useEffect(() => {
    const type = searchParams.get('type') || 'Tous';
    setSelectedCategory(type);
  }, [searchParams]);

  const selectCategory = (category: string) => {
    setSelectedCategory(category);
    if (category === 'Tous') {
      searchParams.delete('type');
    } else {
      searchParams.set('type', category);
    }
    setSearchParams(searchParams);
  };

  const categories = ['Tous', 'Style', 'Accessoires', 'Grooming', 'Culture'];

  const filteredArticles = selectedCategory === 'Tous'
    ? articles
    : articles.filter(art => art.categorie.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="w-full min-h-screen bg-[#0C0C0C] text-[#F7F3EC] py-20 px-4 sm:px-6 lg:px-8 relative" id="category-page">
      {/* Decorative grids */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-[#2D4A3E]/5 pointer-events-none z-0" />
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-[#2D4A3E]/5 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Breadcrumb Navigation Trail */}
        <nav className="flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] text-[#6E6E73] uppercase mb-10 border-b border-[#2D4A3E]/10 pb-4" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#C9A84C] transition-colors">ACCUEIL</Link>
          <span className="text-[#2D4A3E]/30">/</span>
          {selectedCategory === 'Tous' ? (
            <span className="text-[#C9A84C]">COLLECTIONS</span>
          ) : (
            <>
              <Link to="/categories" className="hover:text-[#C9A84C] transition-colors">COLLECTIONS</Link>
              <span className="text-[#2D4A3E]/30">/</span>
              <span className="text-[#C9A84C]">{selectedCategory}</span>
            </>
          )}
        </nav>

        {/* Editorial Heading */}
        <div className="border-b border-[#2D4A3E]/20 pb-10 mb-12 text-center md:text-left">
          <span className="font-mono text-xs tracking-[0.3em] text-[#C9A84C] uppercase">
            ARCHIVES PAR RUBRIQUES
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-light tracking-tight text-[#F7F3EC] mt-2">
            La Galerie d'Inspirations
          </h1>
          <p className="max-w-xl text-sm text-[#6E6E73] font-sans h-auto mt-3 leading-relaxed">
            Parcourez nos collections thématiques de critiques, de compositions vestimentaires et de rituels cosmopolitins.
          </p>
        </div>

        {/* Filters Panel - Minimal & Scrollable on small screens */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          {/* Categories Tab selector */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-4 md:pb-0 scrollbar-none">
            <span className="font-mono text-[10px] tracking-widest text-[#6E6E73] mr-2 uppercase flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#C9A84C]" /> FILTRAGE :
            </span>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => selectCategory(cat)}
                  className={`font-mono text-xs tracking-wider px-4 py-2 hover:text-[#C9A84C] relative transition-colors focus:outline-none whitespace-nowrap cursor-pointer ${
                    active ? 'text-[#C9A84C]' : 'text-[#6E6E73]'
                  }`}
                >
                  {cat.toUpperCase()}
                  {active && (
                    <motion.span
                      layoutId="category-outline"
                      className="absolute inset-0 border border-[#C9A84C]/50 bg-[#C9A84C]/5"
                      style={{ originY: '0px' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="font-mono text-[10px] tracking-widest text-[#6E6E73] flex items-center gap-2自 px-3 py-1 bg-[#1A1612] border border-[#2D4A3E]/10">
            <LayoutGrid className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>EXPOSITION : {filteredArticles.length} CHRONIQUES</span>
          </div>
        </div>

        {/* Masonry / Staggered Grids */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="animate-pulse bg-[#1A1612] border border-[#2D4A3E]/10 h-[28rem]" />
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="border border-[#2D4A3E]/15 p-16 text-center max-w-xl mx-auto my-12 bg-[#1A1612]/30">
            <Calendar className="w-10 h-10 text-[#C9A84C] mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-light mb-1">Curation en Cours</h3>
            <p className="text-sm text-[#6E6E73] font-sans leading-relaxed">
              Nos éditeurs rédigent actuellement l'édition estivale pour la rubrique <span className="text-[#C9A84C] font-mono">{selectedCategory}</span>. Abonnez-vous pour être notifié de sa parution.
            </p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((art) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={art.id}
                >
                  <ArticleCard article={art} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
