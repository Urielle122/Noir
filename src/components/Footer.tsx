import { FormEvent, useState } from 'react';
import { Mail, ArrowRight, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1612] border-t border-[#2D4A3E]/30 text-[#F7F3EC] py-16 px-4 sm:px-6 lg:px-8 mt-24" id="footer-section">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Brand Column */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-3xl tracking-widest text-[#F7F3EC] mb-2">NOIR ATELIER</h3>
            <p className="text-xs font-mono tracking-[0.2em] text-[#C9A84C] uppercase mb-4">L'esthétique afrofuturiste masculine</p>
            <p className="text-sm text-[#6E6E73] font-sans leading-relaxed max-w-sm">
              Une publication trimestrielle et un atelier de curation explorant la convergence du tailoring haut de gamme, du nomadisme utilitaire et du mysticisme panafricain.
            </p>
          </div>
          <div className="mt-8 text-xs font-mono text-[#6E6E73] tracking-widest">
            © {new Date().getFullYear()} NOIR ATELIER. TOUS DROITS RÉSERVÉS.
          </div>
        </div>

        {/* Newsletter Column */}
        <div className="md:col-span-4 flex flex-col justify-start">
          <h4 className="font-mono text-xs tracking-[0.2em] text-[#C9A84C] mb-6 uppercase">NEWSLETTER ARCHIVE</h4>
          <p className="text-sm text-[#6E6E73] mb-4">
            Rejoignez notre cercle d'initiés. Recevez nos analyses de tendances et sorties exclusives de capsules.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-4">
            <div className="relative flex items-center border border-[#2D4A3E]/40 focus-within:border-[#C9A84C] transition-colors duration-300">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="VOTRE ADRESSE EMAIL"
                className="w-full bg-transparent px-4 py-3 text-xs tracking-wider outline-none text-[#F7F3EC] placeholder-[#1c2e26]/80 font-mono"
                required
              />
              <button
                type="submit"
                className="px-4 text-[#C9A84C] hover:text-[#F7F3EC] transition-colors cursor-pointer"
                aria-label="S'abonner"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {subscribed && (
              <p className="text-xs font-mono text-[#C9A84C] animate-pulse">
                ✦ INSCRIPTION ENREGISTRÉE. BIENVENUE DANS LE CERCLE.
              </p>
            )}
          </form>
        </div>

        {/* Links Column */}
        <div className="md:col-span-3 flex flex-col justify-between sm:items-start md:items-end">
          <div className="space-y-6 text-left md:text-right w-full">
            <h4 className="font-mono text-xs tracking-[0.2em] text-[#C9A84C] uppercase">RUBRIQUES</h4>
            <div className="flex flex-col space-y-2 text-xs tracking-widest font-mono text-[#6E6E73]">
              <a href="/categories?type=Style" className="hover:text-[#F7F3EC] transition-colors">STYLE & COUTURE</a>
              <a href="/categories?type=Accessoires" className="hover:text-[#F7F3EC] transition-colors">PARURES / ACCESSOIRES</a>
              <a href="/categories?type=Grooming" className="hover:text-[#F7F3EC] transition-colors">ALCHIMIE / GROOMING</a>
              <a href="/categories?type=Culture" className="hover:text-[#F7F3EC] transition-colors">CRITIQUE CULTURELLE</a>
            </div>
          </div>
          
          <button
            onClick={scrollToTop}
            className="mt-8 flex items-center gap-2 text-xs tracking-widest font-mono text-[#C9A84C] hover:text-[#F7F3EC] transition-colors border border-[#2D4A3E]/30 px-4 py-2 hover:border-[#C9A84C]"
          >
            RETOURNER EN HAUT <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
