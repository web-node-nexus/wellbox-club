import { Eye, ShoppingCart } from 'lucide-react';

export interface ProductCardItem {
  name: string;
  category: string;
  weight: string | number;
  purity: string;
  image: string;
  desc?: string;
}

interface ProductCardProps {
  item: ProductCardItem;
  viewLabel: string;
  buyLabel: string;
  onDetail: () => void;
  onBuy: () => void;
}

export default function ProductCard({ item, viewLabel, buyLabel, onDetail, onBuy }: ProductCardProps) {
  const weightLabel = typeof item.weight === 'number' ? `${item.weight}g` : item.weight;

  return (
    <article className="group">
      <button type="button" onClick={onDetail} className="relative block w-full aspect-[4/5] overflow-hidden bg-[#FFF4D8] text-left shadow-[0_14px_34px_rgba(201,162,39,0.16)] ring-1 ring-[#E8D5A3] group-hover:ring-[#F0C75E] group-hover:shadow-[0_18px_40px_rgba(240,199,94,0.32)] transition-all">
        <img
          src={item.image}
          alt={item.name}
          className="jb-jewel h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span className="jb-sparkle" aria-hidden />
        <span className="absolute top-4 left-4 z-10 text-[10px] tracking-[0.22em] uppercase text-[#16110A] bg-[#F0C75E] px-2.5 py-1 font-semibold">
          {item.purity}
        </span>
      </button>

      <div className="pt-4">
        <p className="text-[10px] tracking-[0.22em] uppercase text-[#C9A227] mb-1">{item.category}</p>
        <h3 className="font-[var(--font-heading)] text-[1.65rem] leading-tight text-[#1C1917]">{item.name}</h3>
        <p className="text-sm text-[#6B645C] mt-1">{weightLabel} · Call for price</p>
        {item.desc && <p className="text-sm text-[#8A837A] mt-2 line-clamp-2">{item.desc}</p>}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onDetail}
            className="flex-1 min-h-11 text-[11px] tracking-[0.12em] uppercase border border-[#C9A227] text-[#C9A227] inline-flex items-center justify-center gap-1 hover:bg-[#FFF4C8] transition-colors"
          >
            <Eye className="w-3.5 h-3.5" /> {viewLabel}
          </button>
          <button
            type="button"
            onClick={onBuy}
            className="jb-btn-gold flex-1 !min-h-11 !px-3 !text-[11px] whitespace-nowrap"
          >
            <ShoppingCart className="w-3.5 h-3.5" /> {buyLabel}
          </button>
        </div>
      </div>
    </article>
  );
}
