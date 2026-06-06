import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, BookOpen, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import Hero from '../components/Hero';
import ArticleCard from '../components/ArticleCard';
import ProductCard from '../components/ProductCard';
import { Article, Product } from '../types';
import { fallbackArticles, fallbackProducts } from '../data';

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isNotionCMS, setIsNotionCMS] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Fetch Articles
        const artRes = await fetch('/api/articles');
        if (artRes.ok) {
          const artJson = await artRes.json();
          setArticles(artJson.data || fallbackArticles);
          setIsNotionCMS(artJson.is_notion || false);
        } else {
          setArticles(fallbackArticles);
        }

        // Fetch Products
        const prodRes = await fetch('/api/produits');
        if (prodRes.ok) {
          const prodJson = await prodRes.json();
          setProducts(prodJson.data || fallbackProducts);
        } else {
          setProducts(fallbackProducts);
        }
      } catch (err) {
        console.warn("Using offline fallback data stores:", err);
        setArticles(fallbackArticles);
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const categories = [
    { name: 'Style', count: articles.filter(a => a.categorie === 'Style').length, desc: 'Neo-Tailoring asymétrique, coupes de précision et vestiaires utilitaires.', bg: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600&auto=format&fit=crop' },
    { name: 'Accessoires', count: articles.filter(a => a.categorie === 'Accessoires').length, desc: 'Bijoux sculpteurs monolithiques, talismans brossés et cuirs d\'avant-garde.', bg: '/src/assets/images/noir_atelier_accessory_1780656271420.png' },
    { name: 'Grooming', count: articles.filter(a => a.categorie === 'Grooming').length, desc: 'Aromathérapie du Sahel, rituels sacrés et huiles botaniques distillées.', bg: '/src/assets/images/noir_atelier_grooming_1780656286666.png' },
    { name: 'Culture', count: articles.filter(a => a.categorie === 'Culture').length, desc: 'Architecture circulaire, nomadisme urbain et expositions clés du continent.', bg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' }
  ];

  return (
    <div className="w-full bg-[#0C0C0C]" id="home-page">
      {/* Cinematic Cover Hero */}
      <Hero />

      {/* Notion Connection Pill indicator */}
      {isNotionCMS && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#2D4A3E]/30 bg-[#2D4A3E]/5 text-xs font-mono text-[#C9A84C]">
            <Sparkles className="w-3 h-3 text-[#C9A84C] animate-spin" />
            <span>CONNECTÉ À NOTION CMS LIVE DATABASE</span>
          </div>
        </div>
      )}

      {/* Recent Articles Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="recent-articles">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-baseline justify-between border-b border-[#2D4A3E]/20 pb-6 mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#C9A84C] uppercase bloque">
              ANALYSES DE SAISON
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#F7F3EC] mt-1.5">
              Chroniques de l'Éditorial
            </h2>
          </div>
          <a
            href="/categories"
            className="group flex items-center gap-2 font-mono text-xs tracking-widest text-[#6E6E73] hover:text-[#F7F3EC] transition-colors mt-4 sm:mt-0"
          >
            PARCOURIR PAR RUBRIQUES
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
          </a>
        </div>

        {/* Loading skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((val) => (
              <div key={val} className="animate-pulse flex flex-col space-y-4 border border-[#2D4A3E]/10 p-6 bg-[#1A1612]">
                <div className="bg-[#2D4A3E]/5 h-56 w-full" />
                <div className="h-4 bg-[#2D4A3E]/10 w-2/3" />
                <div className="h-6 bg-[#2D4A3E]/10 w-full" />
                <div className="h-6 bg-[#2D4A3E]/10 w-5/6" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <ArticleCard article={article} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Categories Bento Column Presentation */}
      <section className="bg-[#1A1612] border-y border-[#2D4A3E]/15 py-24 px-4 sm:px-6 lg:px-8" id="editorial-categories">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="font-mono text-xs tracking-[0.3em] text-[#C9A84C] uppercase">
              STRUCTURE & RUBRIQUES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F7F3EC] tracking-tight mt-2">
              Les Piliers Stylistiques
            </h2>
            <p className="text-sm text-[#6E6E73] font-sans mt-3">
              Quatre angles critiques explorant la fluidité de nos créations pour la garde-robe de l'homme sophistiqué d'aujourd'hui.
            </p>
          </div>

          {/* Grid Cards Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <a
                href={`/categories?type=${cat.name}`}
                key={cat.name}
                className="group relative h-96 overflow-hidden border border-[#2D4A3E]/15 hover:border-[#C9A84C]/40 flex flex-col justify-end p-6 transition-all duration-300"
              >
                {/* Background Image overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={cat.bg}
                    alt={cat.name}
                    className="w-full h-full object-cover object-center opacity-40 group-hover:scale-105 filter grayscale contrast-[1.1] transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1612] via-[#1A1612]/45 to-[#1A1612]/10" />
                </div>

                <div className="relative z-10 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-serif text-2xl font-light text-[#F7F3EC] group-hover:text-[#C9A84C] transition-colors">
                      {cat.name}
                    </h3>
                    <span className="font-mono text-[10px] text-[#C9A84C]">
                      N° 0{i + 1}
                    </span>
                  </div>
                  <p className="text-xs text-[#6E6E73] font-sans leading-relaxed line-clamp-3">
                    {cat.desc}
                  </p>
                  <div className="pt-3 flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    DÉCOUVRIR LES EDITOS <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Shop Selection (Product grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24" id="curated-selection">
        <div className="flex flex-col sm:flex-row items-baseline justify-between border-b border-[#2D4A3E]/20 pb-6 mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#C9A84C] uppercase">
              LE CABINET NOIR ATELIER
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#F7F3EC] mt-1.5">
              Parures & Vestiaire Cinglé
            </h2>
          </div>
          <span className="font-mono text-xs text-[#6E6E73] tracking-[0.1em]">
            SÉLECTION LIMITÉE ET DISPONIBILITÉ
          </span>
        </div>

        {/* Product mapping */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 4].map((v) => (
              <div key={v} className="animate-pulse bg-[#1A1612] border border-[#2D4A3E]/10 p-4 h-80 flex flex-col justify-between">
                <div className="bg-[#2D4A3E]/5 h-44 w-full" />
                <div className="h-4 bg-[#2D4A3E]/10 w-2/3" />
                <div className="h-8 bg-[#2D4A3E]/10 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
