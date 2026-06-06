import { BookOpen, MapPin, Compass, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="w-full bg-[#0C0C0C] text-[#F7F3EC] py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" id="about-page">
      {/* Visual background lines */}
      <div className="absolute top-0 left-1/3 w-[1px] h-full bg-[#2D4A3E]/5 pointer-events-none z-0" />
      <div className="absolute top-0 right-1/3 w-[1px] h-full bg-[#2D4A3E]/5 pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-24">
        
        {/* Section 1: Manifesto Header */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <span className="font-mono text-xs tracking-[0.3em] text-[#C9A84C] uppercase block">
            MANIFESTE DE LA MARQUE
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-light tracking-tight leading-none">
            Noir Atelier
          </h1>
          <p className="font-serif text-xl sm:text-2xl text-[#C9A84C] italic leading-relaxed font-light">
            « Retrouver nos récits passés, dessiner les habits de nos empires futurs »
          </p>
        </div>

        {/* Section 2: Splendid Grid Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square overflow-hidden bg-zinc-950 border border-[#2D4A3E]/20">
            <img
              src="/src/assets/images/noir_atelier_hero_1780656254664.png"
              alt="L'esthétique Noir Atelier drapé"
              className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Stamp Overlay */}
            <div className="absolute bottom-6 left-6 bg-[#0C0C0C] border border-[#C9A84C]/50 px-4 py-2 font-mono text-[9px] tracking-widest text-[#C9A84C]">
              EST. 2026 ・ LAB
            </div>
          </div>

          <div className="space-y-6 font-sans text-sm sm:text-base leading-relaxed text-[#F7F3EC]/80">
            <h2 className="font-serif text-3xl text-[#F7F3EC] tracking-wide font-light leading-snug">
              Une Curation d'Avant-Garde Pour l'Homme Moderne
            </h2>
            <p>
              Noir Atelier est né de l'ambition de créer une plateforme d'esthétique et de mode éditoriale pour l'homme cosmopolite contemporain. Nous considérons le vêtement non comme un outil d'apparat passif, mais comme une armure sartoriale autonome capable d'exposer la personnalité, l'héritage et la direction de celui qui le porte.
            </p>
            <p>
              Notre nom, Noir Atelier, reflète la fusion d'une sensibilité minimaliste parisienne raffinée avec les structures textiles traditionnelles riches d'Afrique subsaharienne. L'afrofuturisme est notre guide esthétique : une vision prospective où la science, l'architecture circulaire et le design contemporain cohabitent en parfaite harmonie avec nos racines historiques.
            </p>
          </div>
        </div>

        {/* Section 3: Vision Columns */}
        <div className="border-t border-[#2D4A3E]/20 pt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="text-[#C9A84C] w-8 h-8 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl tracking-wide text-[#F7F3EC] font-normal">Sartorialité Globale</h3>
            <p className="text-xs text-[#6E6E73] font-sans leading-relaxed">
              Nous opérons à la confluence de Dakar, Johannesburg, Paris et Tokyo, capturant les murmures urbains et les expressions d'un style métissé international.
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="text-[#C9A84C] w-8 h-8 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl tracking-wide text-[#F7F3EC] font-normal">Curation Rigoureuse</h3>
            <p className="text-xs text-[#6E6E73] font-sans leading-relaxed">
              Chaque produit présenté sur notre plateforme est trié sur le volet par nos rédacteurs et sélectionné pour sa structure, la durabilité de ses matériaux et sa noblesse esthétique.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-[#C9A84C] w-8 h-8 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl tracking-wide text-[#F7F3EC] font-normal">Critique Écrite</h3>
            <p className="text-xs text-[#6E6E73] font-sans leading-relaxed">
              Nous n'aimons pas la mode éphémère. Chaque article est une analyse culturelle approfondie interrogeant l'impact social, matériel et esthétique des vêtements.
            </p>
          </div>
        </div>

        {/* Section 4: Atmospheric quote banner */}
        <div className="relative bg-[#1A1612] border border-[#2D4A3E]/15 p-12 text-center overflow-hidden">
          {/* Subtle logo vector */}
          <div className="absolute inset-0 opacity-5 flex items-center justify-center scale-150">
            <span className="font-serif text-[10vw]">NA</span>
          </div>

          <p className="relative z-10 font-serif text-lg sm:text-2xl text-[#C9A84C]/90 italic max-w-2xl mx-auto leading-relaxed">
            « Pour la nouvelle génération d'hommes exigeants, le vêtement n'est plus une parure superficielle. C'est l'expression silencieuse d'un voyage créatif, d'une spiritualité autonome et d'une souveraineté esthétique absolue. »
          </p>
          
          <div className="relative z-10 mt-6 flex items-center justify-center gap-2 text-xs font-mono tracking-widest text-[#6E6E73]">
            <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" /> PARIS PAR LYON ・ DAKAR ROUGE
          </div>
        </div>

      </div>
    </div>
  );
}
