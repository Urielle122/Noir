import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, ShoppingBag, Eye, Heart, Share2, Sparkles, AlertCircle } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import ProductCard from '../components/ProductCard';
import ArticleCard from '../components/ArticleCard';
import { Article, Product } from '../types';
import { fallbackArticles, fallbackProducts } from '../data';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    async function loadArticleData() {
      try {
        setLoading(true);
        setErrorStatus(null);
        
        // Load all products (to display linked ones)
        const prodRes = await fetch('/api/produits');
        let productsList = fallbackProducts;
        if (prodRes.ok) {
          const prodJson = await prodRes.json();
          productsList = prodJson.data || fallbackProducts;
        }
        setAllProducts(productsList);

        // Fetch single article
        const artRes = await fetch(`/api/articles?slug=${slug}`);
        if (artRes.ok) {
          const artJson = await artRes.json();
          setArticle(artJson);
        } else {
          // If status is not 200, find in fallback
          const localArt = fallbackArticles.find(a => a.slug === slug);
          if (localArt) {
            setArticle(localArt);
          } else {
            setErrorStatus("L'article demandé est introuvable");
          }
        }

        // Load related articles
        const listRes = await fetch('/api/articles');
        if (listRes.ok) {
          const listJson = await listRes.json();
          const allArt = listJson.data || fallbackArticles;
          setRelatedArticles(allArt.filter((a: Article) => a.slug !== slug).slice(0, 2));
        } else {
          setRelatedArticles(fallbackArticles.filter(a => a.slug !== slug).slice(0, 2));
        }

      } catch (err) {
        console.warn("Using offline fallbacks for detailed view:", err);
        const localArt = fallbackArticles.find(a => a.slug === slug);
        if (localArt) {
          setArticle(localArt);
        } else {
          setErrorStatus("Erreur de communication. Reconnexion en cours.");
        }
        setRelatedArticles(fallbackArticles.filter(a => a.slug !== slug).slice(0, 2));
      } finally {
        setLoading(false);
        // Scroll to top upon transition
        window.scrollTo(0, 0);
      }
    }
    loadArticleData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0C0C0C] flex flex-col justify-center items-center text-[#F7F3EC]">
        <div className="w-12 h-12 border-2 border-[#C9A84C] border-t-transparent rounded-full animate-spin mb-4" />
        <span className="font-mono text-xs tracking-widest text-[#6E6E73] uppercase">CHARGEMENT DES RITUELS ÉDITORIAUX...</span>
      </div>
    );
  }

  if (errorStatus || !article) {
    return (
      <div className="min-h-screen bg-[#0C0C0C] flex flex-col justify-center items-center text-[#F7F3EC] px-4">
        <AlertCircle className="w-12 h-12 text-[#C9A84C] mb-4" />
        <h2 className="font-serif text-3xl mb-2">Chronique Introuvable</h2>
        <p className="text-sm text-[#6E6E73] font-mono mb-8 text-center max-w-md">{errorStatus || "Aucun article correspondant à ce nom."}</p>
        <Link to="/" className="px-6 py-3 bg-[#2D4A3E] text-[#F7F3EC] font-mono text-xs tracking-[0.2em] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-colors uppercase">
          RETOURNER À L'ACCUEIL
        </Link>
      </div>
    );
  }

  // Find linked products based on list
  const linkedProducts = allProducts.filter(p => {
    // Check if products list inside article holds ids
    if (article.produits && article.produits.includes(p.id)) return true;
    // Check if product itself lists this article id
    if (p.articles_lies && (p.articles_lies.includes(article.id) || p.articles_lies.includes(article.slug))) return true;
    return false;
  });

  const publishDate = new Date(article.date_publication).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="w-full bg-[#0C0C0C] text-[#F7F3EC] relative" id="article-detail-page">
      {/* Gold Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#C9A84C] origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      {/* Background aesthetics line */}
      <div className="absolute top-0 left-1/3 w-[1px] h-full bg-[#2D4A3E]/5 pointer-events-none z-0" />
      
      {/* Editorial Header Cover */}
      <section className="relative w-full h-[65vh] flex items-end pb-12 z-10 overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img
            src={article.image_couverture}
            alt={article.titre}
            className="w-full h-full object-cover object-center opacity-60 filter grayscale contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/30 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 w-full">
          {/* Breadcrumb Navigation Trail */}
          <nav className="flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] text-[#6E6E73] uppercase mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#C9A84C] transition-colors">ACCUEIL</Link>
            <span className="text-[#2D4A3E]/30">/</span>
            <Link to="/categories" className="hover:text-[#C9A84C] transition-colors">COLLECTIONS</Link>
            <span className="text-[#2D4A3E]/30">/</span>
            <Link to={`/categories?type=${article.categorie}`} className="hover:text-[#C9A84C] transition-colors">{article.categorie}</Link>
            <span className="text-[#2D4A3E]/30">/</span>
            <span className="text-[#C9A84C] truncate max-w-[150px] sm:max-w-xs">{article.titre}</span>
          </nav>

          {/* Back Action */}
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#C9A84C] hover:text-[#F7F3EC] transition-colors mb-8 cursor-pointer focus:outline-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> RETOUR DÉFILÉ
          </button>

          {/* Category Pill */}
          <span className="font-mono text-[9px] tracking-[0.25em] uppercase border-l-2 border-[#C9A84C] pl-2 text-[#C9A84C] block mb-4">
            RUBRIQUE : {article.categorie}
          </span>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight max-w-3xl">
            {article.titre}
          </h1>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-[#2D4A3E]/20 text-xs font-mono text-[#6E6E73] tracking-widest">
            <span>PAR : {article.auteur?.nom.toUpperCase() || "KOFI ADEBAYO"}</span>
            <span className="hidden sm:inline">|</span>
            <span>PUBLIÉ LE : {publishDate}</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 text-[#C9A84C] mr-1.5" /> {article.temps_lecture || "5 min"} LECTURE
            </span>
          </div>
        </div>
      </section>

      {/* Main Column layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        
        {/* Left Side: Editorial Body */}
        <div className="lg:col-span-8">
          <div className="prose prose-invert max-w-none text-[#F7F3EC]/90 leading-relaxed font-sans space-y-8 text-base">
            <p className="font-serif text-lg text-[#C9A84C] italic border-l border-l-[#C9A84C] pl-4 py-1 leading-relaxed">
              "{article.extrait}"
            </p>

            {/* Split body paragraphs on newline to style beautifully */}
            {article.contenu?.split('\n\n').map((para, idx) => {
              if (para.trim().startsWith('###')) {
                return (
                  <h3 key={idx} className="font-serif text-2xl sm:text-3xl text-[#F7F3EC] font-light tracking-tight mt-12 mb-4">
                    {para.replace('###', '').trim()}
                  </h3>
                );
              }
              if (para.trim().startsWith('>')) {
                return (
                  <blockquote key={idx} className="border-l-2 border-[#C9A84C] pl-6 py-2 my-8 font-serif text-lg italic text-[#F7F3EC]/80 bg-[#1A1612]/50">
                    {para.replace('>', '').replace(/"/g, '').trim()}
                  </blockquote>
                );
              }
              if (para.trim().startsWith('```')) {
                return (
                  <pre key={idx} className="font-mono text-xs text-[#C9A84C] bg-[#1A1612] p-6 border border-[#2D4A3E]/30 overflow-auto tracking-normal leading-normal whitespace-pre">
                    {para.replace(/```/g, '').trim()}
                  </pre>
                );
              }
              return (
                <p key={idx} className="leading-relaxed">
                  {para}
                </p>
              );
            })}
          </div>

          {/* Social Interactions */}
          <div className="flex items-center gap-6 mt-16 pt-8 border-t border-[#2D4A3E]/20 font-mono text-xs tracking-widest text-[#6E6E73]">
            <button
              onClick={() => setLiked(!liked)}
              className="flex items-center gap-1.5 hover:text-[#C9A84C] transition-colors focus:outline-none"
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-[#C9A84C] text-[#C9A84C]' : ''}`} />
              <span>{liked ? 'AIMÉ (17)' : "J'AIME"}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-[#C9A84C] transition-colors focus:outline-none">
              <Share2 className="w-4 h-4" />
              <span>PARTAGER L'ÉDITO</span>
            </button>
          </div>
        </div>

        {/* Right Side: Authors & Products Column */}
        <div className="lg:col-span-4 space-y-12">
          {/* Editor Card */}
          <div className="border border-[#2D4A3E]/20 p-6 bg-[#1A1612]/30">
            <h4 className="font-mono text-xs tracking-[0.2em] text-[#C9A84C] mb-4 uppercase">CRÉATEUR EN VEDETTE</h4>
            <div className="flex items-center space-x-4">
              <img
                src={article.auteur?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"}
                alt={article.auteur?.nom || "Kofi Adebayo"}
                className="w-14 h-14 rounded-full object-cover filter grayscale border border-[#C9A84C]/30"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-serif text-lg font-medium text-[#F7F3EC] leading-tight">{article.auteur?.nom || "Kofi Adebayo"}</p>
                <p className="font-mono text-[10px] text-[#C9A84C] tracking-wide mt-1">{article.auteur?.role || "Co-Fondateur & Styliste"}</p>
              </div>
            </div>
            <p className="text-xs text-[#6E6E73] leading-relaxed mt-4">
              Globe-trotter parisien, explore la réminiscence vestimentaire afro-futuriste à travers des silhouettes contemporaines et le néo-tailoring minimaliste.
            </p>
          </div>

          {/* Linked Products Panel */}
          <div className="border border-[#2D4A3E]/20 p-6 bg-[#1A1612]/30">
            <div className="flex items-center gap-2 mb-6 border-b border-[#2D4A3E]/25 pb-3">
              <ShoppingBag className="w-4 h-4 text-[#C9A84C]" />
              <h4 className="font-mono text-xs tracking-[0.2em] text-[#C9A84C] uppercase">PIÈCES DE LA SILHOUETTE</h4>
            </div>

            {linkedProducts.length === 0 ? (
              <div className="text-center py-6">
                <span className="font-mono text-xs text-[#6E6E73] uppercase">AUCUNE PARURE ASSOCIEE SUR AMAZON</span>
              </div>
            ) : (
              <div className="space-y-6">
                {linkedProducts.map((p) => (
                  <div key={p.id} className="group relative border border-[#2D4A3E]/10 p-3 bg-[#1A1612] flex gap-4 transition-all hover:border-[#C9A84C]/20">
                    <img
                      src={p.produit_image}
                      alt={p.produit_nom}
                      className="w-16 h-16 object-cover filter grayscale contrast-[1.05] group-hover:grayscale-0 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h5 className="font-serif text-xs font-normal text-[#F7F3EC] line-clamp-1 leading-snug">{p.produit_nom}</h5>
                        <p className="font-mono text-[9px] text-[#C9A84C] mt-0.5">{p.produit_prix}</p>
                      </div>
                      <a
                        href={p.produit_lien}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex self-start items-center gap-1 font-mono text-[8px] tracking-widest text-[#F7F3EC] bg-[#2D4A3E] px-2.5 py-1 hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-colors uppercase"
                      >
                        VOIR SUR AMAZON
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related articles on Bottom */}
      <section className="bg-[#1A1612] border-t border-[#2D4A3E]/20 py-24 px-4 sm:px-6 lg:px-8 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="border-b border-[#2D4A3E]/20 pb-4 mb-12 flex items-baseline justify-between">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F3EC] tracking-tight">Lectures Analogues</h3>
            <span className="font-mono text-[10px] tracking-widest text-[#6E6E73] uppercase">PROCHAINES CHRONIQUES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {relatedArticles.map((relArt) => (
              <div key={relArt.id}>
                <ArticleCard article={relArt} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
