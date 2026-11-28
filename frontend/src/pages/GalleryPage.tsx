import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { galleryService } from '../services/gallery';
import { DesignGalleryItem } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Sparkles,
  Scissors,
  Search,
  Plus,
  Heart,
  ArrowRight,
  Filter,
  Check,
  Tag
} from 'lucide-react';

// High-definition bundled SVG pattern illustrations
const DesignSvgThumb: React.FC<{ iconType?: string | null; category: string }> = ({ iconType, category }) => {
  if (category === 'blouse' || iconType === 'princess-cut' || iconType === 'boat-neck' || iconType === 'deep-u') {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full text-[#7653C9] p-3 drop-shadow-sm">
        {/* Blouse outline */}
        <path
          d="M30 35 L45 25 Q60 38 75 25 L90 35 L85 65 L78 65 L78 95 L42 95 L42 65 L35 65 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Princess cut / deep curve details */}
        <path d="M48 40 Q40 65 48 95" fill="none" stroke="#A78BFA" strokeWidth="2.5" strokeDasharray="3 3" />
        <path d="M72 40 Q80 65 72 95" fill="none" stroke="#A78BFA" strokeWidth="2.5" strokeDasharray="3 3" />
        {/* Golden latkans dori */}
        <path d="M52 28 Q60 48 68 28" fill="none" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="60" cy="52" r="3" fill="#F59E0B" />
      </svg>
    );
  }

  if (category === 'neck' || iconType === 'mandarin-collar' || iconType === 'sweetheart' || iconType === 'square-neck') {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full text-[#7653C9] p-3 drop-shadow-sm">
        {/* Shoulders & Chest */}
        <path
          d="M20 50 Q60 20 100 50 L95 85 L25 85 Z"
          fill="none"
          stroke="#DDD0FF"
          strokeWidth="3"
        />
        {/* Sweetheart / Collar cut */}
        <path
          d="M45 32 Q60 50 60 62 Q60 50 75 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Mirror / Threadwork dots */}
        <circle cx="50" cy="40" r="2.5" fill="#F59E0B" />
        <circle cx="60" cy="48" r="2.5" fill="#F59E0B" />
        <circle cx="70" cy="40" r="2.5" fill="#F59E0B" />
      </svg>
    );
  }

  // Sleeves
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full text-[#7653C9] p-3 drop-shadow-sm">
      {/* Puff / Bell Sleeve Outline */}
      <path
        d="M35 30 Q15 60 40 85 L75 85 Q95 60 75 30 Q55 20 35 30 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Gathers / Pleats */}
      <path d="M38 35 Q40 50 42 65" fill="none" stroke="#A78BFA" strokeWidth="2" />
      <path d="M55 27 Q55 50 55 70" fill="none" stroke="#A78BFA" strokeWidth="2" />
      <path d="M70 35 Q68 50 66 65" fill="none" stroke="#A78BFA" strokeWidth="2" />
      {/* Brocade Zari Border */}
      <rect x="40" y="80" width="35" height="8" rx="2" fill="#F59E0B" opacity="0.9" />
    </svg>
  );
};

export const GalleryPage: React.FC = () => {
  const { t, language } = useTranslation();
  const navigate = useNavigate();

  const [designs, setDesigns] = useState<DesignGalleryItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [favourites, setFavourites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('stitchly_fav_designs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const loadDesigns = async (cat: string) => {
    try {
      setLoading(true);
      const data = await galleryService.getDesigns(cat);
      setDesigns(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDesigns(selectedCategory);
  }, [selectedCategory]);

  const toggleFavourite = (code: string) => {
    let updated: string[];
    if (favourites.includes(code)) {
      updated = favourites.filter((c) => c !== code);
    } else {
      updated = [...favourites, code];
    }
    setFavourites(updated);
    localStorage.setItem('stitchly_fav_designs', JSON.stringify(updated));
  };

  const handleApplyToOrder = (design: DesignGalleryItem) => {
    navigate(`/orders/new?design_code=${encodeURIComponent(design.design_code)}&design_title=${encodeURIComponent(design.title)}`);
  };

  const filteredDesigns = designs.filter((d) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      d.title.toLowerCase().includes(q) ||
      d.design_code.toLowerCase().includes(q) ||
      (d.tags && d.tags.toLowerCase().includes(q))
    );
  });

  const categories = [
    { key: 'all', label: t.allDesigns },
    { key: 'blouse', label: t.blouses },
    { key: 'neck', label: t.necklines },
    { key: 'sleeve', label: t.sleeves },
  ];

  return (
    <div className="space-y-5 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <Scissors className="w-6 h-6 text-[#7653C9]" />
            <span>{t.galleryTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">{t.appTagline}</p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search BL-101, boat-neck, puff..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-[#DDD0FF] rounded-xl text-xs font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9] shadow-sm"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setSelectedCategory(c.key)}
            className={`px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all shadow-sm ${
              selectedCategory === c.key
                ? 'bg-[#7653C9] text-white shadow-royal'
                : 'bg-white text-slate-600 border border-[#DDD0FF] hover:bg-[#F7F4FF]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Gallery Cards Grid */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : filteredDesigns.length === 0 ? (
        <div className="royal-card p-8 text-center text-slate-400 font-medium">
          No designs found matching your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDesigns.map((d) => {
            const isFav = favourites.includes(d.design_code);
            return (
              <div
                key={d.id}
                className="royal-card overflow-hidden shadow-royal hover:shadow-royal-lg transition-all flex flex-col justify-between group border-[#DDD0FF]"
              >
                <div>
                  {/* Visual Pattern Illustration Box */}
                  <div className="h-44 bg-gradient-to-br from-[#F7F4FF] via-white to-[#DDD0FF]/30 flex items-center justify-center relative border-b border-[#DDD0FF]/40">
                    <DesignSvgThumb iconType={d.svg_icon} category={d.category} />
                    
                    {/* Design Code Badge */}
                    <span className="absolute top-3 left-3 bg-[#29213D] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                      {d.design_code}
                    </span>

                    {/* Difficulty Badge */}
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#7653C9] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#DDD0FF] shadow-sm">
                      {d.difficulty_level}
                    </span>

                    {/* Favourite Button */}
                    <button
                      type="button"
                      onClick={() => toggleFavourite(d.design_code)}
                      className={`absolute bottom-3 right-3 p-2 rounded-full transition-all shadow-sm ${
                        isFav
                          ? 'bg-rose-50 text-rose-500 scale-110'
                          : 'bg-white/80 text-slate-400 hover:text-rose-500 hover:bg-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-2">
                    <h3 className="font-black text-base text-[#29213D] group-hover:text-[#7653C9] transition-colors">
                      {d.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium line-clamp-2">
                      {d.description}
                    </p>

                    {d.tags && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {d.tags.split(',').map((tag, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-semibold bg-[#F7F4FF] text-[#7653C9] px-2 py-0.5 rounded-md border border-[#DDD0FF]/60"
                          >
                            #{tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Apply to Order Action Footer */}
                <div className="p-4 pt-0">
                  <button
                    type="button"
                    onClick={() => handleApplyToOrder(d)}
                    className="w-full py-2.5 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-xl text-xs font-black shadow-sm transition-all flex items-center justify-center space-x-1.5 active:scale-98"
                  >
                    <span>{t.applyToOrder}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
