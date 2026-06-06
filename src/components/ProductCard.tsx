import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="group flex flex-col justify-between h-full bg-[#1A1612] border border-[#2D4A3E]/10 hover:border-[#C9A84C]/30 p-4 transition-all duration-300"
      id={`product-card-${product.id}`}
    >
      {/* Product Image Stage */}
      <div className="relative w-full aspect-square overflow-hidden bg-[#0C0C0C] flex items-center justify-center p-2 mb-4">
        <a href={product.produit_lien} target="_blank" rel="noopener noreferrer" className="w-full h-full relative block">
          <img
            src={product.produit_image}
            alt={product.produit_nom}
            className="w-full h-full object-cover object-center contrast-[1.02] group-hover:scale-105 transition-all duration-500"
            referrerPolicy="no-referrer"
          />
          {/* Subtle Hover Lens Overlay */}
          <div className="absolute inset-0 bg-[#1A1612]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="bg-[#1A1612] border border-[#C9A84C]/50 px-3 py-1.5 font-mono text-[9px] tracking-widest text-[#C9A84C] flex items-center gap-1">
              DÉCOUVRIR <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </a>
      </div>

      {/* Product Information */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="mb-4">
          {/* Subtle brand tag */}
          <span className="font-mono text-[8px] tracking-[0.3em] text-[#C9A84C]/60 uppercase block mb-1">
            SELECTION NOIR ATELIER
          </span>
          <a 
            href={product.produit_lien} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="font-serif text-base text-[#F7F3EC] hover:text-[#C9A84C] transition-colors leading-tight line-clamp-2 block focus:outline-none"
          >
            {product.produit_nom}
          </a>
        </div>

        {/* Pricing and Action */}
        <div className="flex items-center justify-between pt-3 border-t border-[#2D4A3E]/15">
          <div className="flex flex-col">
            <span className="font-mono text-[8px] text-[#6E6E73] tracking-widest uppercase">TARIF CURATION</span>
            <span className="font-mono text-xs font-semibold text-[#F7F3EC]">{product.produit_prix}</span>
          </div>

          <motion.a
            href={product.produit_lien}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#2D4A3E] hover:bg-[#C9A84C] text-[#F7F3EC] hover:text-[#0A0A0A] font-mono text-[10px] tracking-wider transition-colors duration-300 shadow-md focus:outline-none"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Voir sur Amazon</span>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
