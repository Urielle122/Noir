import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  // Format published date in French
  const formattedDate = new Date(article.date_publication).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Assign subtle color themes for tags based on category
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Style': return 'text-[#C9A84C] border-[#C9A84C]/30 bg-[#C9A84C]/5';
      case 'Accessoires': return 'text-[#2D4A3E] border-[#2D4A3E]/30 bg-[#2D4A3E]/5';
      case 'Grooming': return 'text-amber-500 border-amber-500/30 bg-amber-500/5';
      case 'Culture': return 'text-blue-400 border-blue-400/30 bg-blue-400/5';
      default: return 'text-[#6E6E73] border-white/10';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.article 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10px" }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col justify-between h-full border border-[#2D4A3E]/10 bg-[#1A1612] hover:border-[#2D4A3E]/40 overflow-hidden"
      id={`article-card-${article.slug}`}
    >
      {/* Background Frame / Lines for editorial luxury feel */}
      <div className="absolute top-0 left-0 w-1/2 h-full border-r border-[#2D4A3E]/5 pointer-events-none z-0" />
      
      <div className="relative z-10 flex flex-col">
        {/* Cover Image Frame */}
        <motion.div variants={itemVariants} className="relative w-full aspect-[4/3] overflow-hidden bg-[#1A1612]">
          <Link to={`/article/${article.slug}`}>
            <img
              src={article.image_couverture}
              alt={article.titre}
              className="w-full h-full object-cover object-center filter grayscale contrast-[1.05] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </Link>
          
          {/* Cover category tag */}
          <span className={`absolute top-4 left-4 font-mono text-[9px] tracking-[0.2em] uppercase border px-2.5 py-1 backdrop-blur-md ${getCategoryColor(article.categorie)}`}>
            {article.categorie}
          </span>
        </motion.div>

        {/* Content Details */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Metadata */}
          <motion.div variants={itemVariants} className="flex items-center space-x-4 mb-3">
            <span className="font-mono text-[9px] text-[#6E6E73] tracking-[0.1em] uppercase">
              {formattedDate}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2D4A3E]/40" />
            <span className="flex items-center font-mono text-[9px] text-[#6E6E73] tracking-[0.1em]">
              <Clock className="w-3 h-3 text-[#C9A84C] mr-1" />
              {article.temps_lecture || "5 min"}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants}>
            <Link to={`/article/${article.slug}`} className="focus:outline-none">
              <h3 className="font-serif text-xl sm:text-2xl text-[#F7F3EC] group-hover:text-[#C9A84C] transition-colors duration-300 font-normal leading-snug line-clamp-2">
                {article.titre}
              </h3>
            </Link>
          </motion.div>

          {/* Excerpt */}
          <motion.p variants={itemVariants} className="mt-3 text-xs sm:text-sm text-[#6E6E73] font-sans leading-relaxed line-clamp-3">
            {article.extrait}
          </motion.p>
        </div>
      </div>

      {/* Card Action Link */}
      <motion.div variants={itemVariants} className="p-6 pt-0 relative z-10 mt-auto">
        <Link
          to={`/article/${article.slug}`}
          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#C9A84C] group-hover:text-[#F7F3EC] transition-colors duration-300"
        >
          LIRE L'ARTICLES CRITIQUE
          <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1.5 transition-transform duration-300" />
        </Link>
      </motion.div>
    </motion.article>
  );
}
