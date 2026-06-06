import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const scrollToArticles = () => {
    const section = document.getElementById('recent-articles');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden bg-black" id="hero-section">
      {/* Background Cover Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/noir_atelier_hero_1780656254664.png"
          alt="Noir Atelier Afrofuturist Menswear Cover"
          className="w-full h-full object-cover object-center opacity-70 scale-105 filter brightness-90 animate-[pulse_10s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/85 via-transparent to-[#0A0A0A]/20" />
      </div>

      {/* Floating Meta Labels - Left and Right */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 0.5, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute left-6 bottom-16 hidden lg:flex flex-col space-y-2 z-10"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#F7F3EC]">TOME SE_01 / N° 17</span>
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#C9A84C]">COUTURE AFROFUTURISTE</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 0.5, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute right-6 bottom-16 hidden lg:flex flex-col space-y-2 text-right z-10"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#F7F3EC]">LATITUDE 48.8566° N</span>
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#F7F3EC]">INTERNATIONAL EDITION</span>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center mt-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Tag */}
          <motion.div
            variants={itemVariants}
            className="inline-block border border-[#C9A84C]/50 px-4 py-1.5 rounded-none bg-[#0A0A0A]/60"
          >
            <span className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-[#C9A84C] uppercase">
              ✦ ÉDITION LIMITÉE ESTIVAL 2026
            </span>
          </motion.div>

          {/* Majestic Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-[#F7F3EC] leading-[1.05] tracking-tight text-shadow"
          >
            L'Armure <br className="hidden sm:inline" />
            <span className="italic font-light text-[#C9A84C]">Sartoriale</span> du Futur
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl mx-auto text-sm sm:text-lg text-[#F7F3EC]/80 font-sans tracking-wide leading-relaxed font-light"
          >
            Découvrez une vision esthétique sans compromis, mariant coupes géométriques modernes et parures asymétriques issues de l'héritage africain.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={itemVariants}
            className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={scrollToArticles}
              className="w-full sm:w-auto px-8 py-4 bg-[#2D4A3E] hover:bg-[#C9A84C] text-[#F7F3EC] hover:text-[#0A0A0A] font-mono text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-lg cursor-pointer"
            >
              LIRE L'ÉDITORIAL
            </button>
            <a
              href="/categories"
              className="w-full sm:w-auto px-8 py-4 border border-[#C9A84C] hover:border-[#C9A84C] text-[#F7F3EC] hover:text-[#C9A84C] font-mono text-xs tracking-[0.2em] uppercase bg-black/40 backdrop-blur-sm transition-all duration-300"
            >
              EXPLORER LES PARURES
            </a>
          </motion.div>
        </motion.div>

        {/* Floating Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="absolute bottom-[-10vh] left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10"
          onClick={scrollToArticles}
        >
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#6E6E73] uppercase hidden sm:inline">DÉFILER</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-[#C9A84C]"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
