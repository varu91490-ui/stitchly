import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fabricService } from '../services/fabrics';
import { FabricItem } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Layers,
  Search,
  Sparkles,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const FabricPage: React.FC = () => {
  const { t, language } = useTranslation();
  const navigate = useNavigate();

  const [fabrics, setFabrics] = useState<FabricItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const loadFabrics = async (cat: string) => {
    try {
      setLoading(true);
      const data = await fabricService.getFabrics(cat);
      setFabrics(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFabrics(selectedCategory);
  }, [selectedCategory]);

  const handleOrderWithFabric = (fabric: FabricItem) => {
    navigate(`/orders/new?fabric=${encodeURIComponent(fabric.name)}&fabric_category=${encodeURIComponent(fabric.category)}`);
  };

  const filteredFabrics = fabrics.filter((f) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q);
  });

  const categories = [
    { key: 'all', label: 'All Fabrics' },
    { key: 'Silk', label: 'Pure Silks' },
    { key: 'Brocade', label: 'Brocade & Zari' },
    { key: 'Cotton', label: 'Cotton Handloom' },
    { key: 'Georgette', label: 'Georgette' },
    { key: 'Organza', label: 'Organza' },
    { key: 'Velvet', label: 'Velvet' },
  ];

  return (
    <div className="space-y-5 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <Layers className="w-6 h-6 text-[#7653C9]" />
            <span>{t.fabricsTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">{t.appTagline}</p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Silk, Brocade, Linen..."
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

      {/* Fabrics Grid */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : filteredFabrics.length === 0 ? (
        <div className="royal-card p-8 text-center text-slate-400 font-medium">
          No fabrics found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFabrics.map((f) => (
            <div
              key={f.id}
              className="royal-card overflow-hidden shadow-royal hover:shadow-royal-lg transition-all flex flex-col justify-between group border-[#DDD0FF]"
            >
              <div>
                {/* Visual Color Swatch Banner */}
                <div
                  style={{ backgroundColor: f.color_hex }}
                  className="h-28 relative flex items-end p-3 text-white"
                >
                  <div className="absolute inset-0 bg-black/15 pointer-events-none" />
                  <div className="relative z-10 flex justify-between items-center w-full">
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md uppercase tracking-wider">
                      {f.category}
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white text-[#29213D] shadow-sm">
                      ₹{f.price_per_meter} / m
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-2.5">
                  <div className="flex justify-between items-start">
                    <h3 className="font-black text-base text-[#29213D] group-hover:text-[#7653C9] transition-colors">
                      {f.name}
                    </h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                      f.in_stock ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {f.in_stock ? t.inStock : t.outOfStock}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 font-medium line-clamp-2">
                    {f.description}
                  </p>

                  <div className="flex justify-between items-center text-xs text-slate-600 pt-1 border-t border-[#DDD0FF]/40">
                    <span className="flex items-center space-x-1 font-semibold text-[#7653C9]">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>{t.popularity}: {f.popularity_score}%</span>
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {f.care_instructions || 'Hand wash'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => handleOrderWithFabric(f)}
                  className="w-full py-2.5 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-xl text-xs font-black shadow-sm transition-all flex items-center justify-center space-x-1.5 active:scale-98"
                >
                  <span>{t.orderWithFabric}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
