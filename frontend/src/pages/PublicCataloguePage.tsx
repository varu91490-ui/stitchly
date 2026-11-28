import React, { useState, useEffect } from 'react';
import { galleryService } from '../services/gallery';
import { fabricService } from '../services/fabrics';
import { DesignGalleryItem, FabricItem } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Sparkles,
  Scissors,
  Layers,
  MessageCircle,
  ExternalLink,
  Search,
  CheckCircle2,
  Heart
} from 'lucide-react';

export const PublicCataloguePage: React.FC = () => {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'DESIGNS' | 'FABRICS'>('DESIGNS');
  const [designs, setDesigns] = useState<DesignGalleryItem[]>([]);
  const [fabrics, setFabrics] = useState<FabricItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    Promise.all([
      galleryService.getDesigns(),
      fabricService.getFabrics(),
    ]).then(([d, f]) => {
      setDesigns(d);
      setFabrics(f);
    }).finally(() => setLoading(false));
  }, []);

  const handleInquireDesign = (design: DesignGalleryItem) => {
    const text = encodeURIComponent(
      `Hello! I love the *${design.title}* (Code: ${design.design_code}) from your Stitchly Studio showcase. Could you please share stitching availability and pricing?`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleInquireFabric = (fabric: FabricItem) => {
    const text = encodeURIComponent(
      `Hello! I saw your *${fabric.name}* (${fabric.category}) in your boutique collection. Is it in stock for bespoke stitching?`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      
      {/* Client Welcome Hero Banner */}
      <div className="royal-card p-6 sm:p-8 bg-gradient-to-r from-[#29213D] via-[#3B2C5C] to-[#7653C9] text-white shadow-royal-lg border-none relative overflow-hidden text-center sm:text-left">
        <div className="max-w-xl space-y-2">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 text-[#DDD0FF] text-xs font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Bespoke Boutique Lookbook</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Designer Patterns & Luxury Fabrics
          </h1>
          <p className="text-xs sm:text-sm text-[#DDD0FF] font-medium leading-relaxed">
            Browse our signature blouse backs, neckline styles, and pure South silks. Direct 1-click WhatsApp inquiry with our master tailor.
          </p>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex bg-[#F7F4FF] p-1.5 rounded-2xl border border-[#DDD0FF] max-w-sm mx-auto shadow-sm">
        <button
          type="button"
          onClick={() => setTab('DESIGNS')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-1.5 ${
            tab === 'DESIGNS' ? 'bg-[#7653C9] text-white shadow-royal' : 'text-slate-600'
          }`}
        >
          <Scissors className="w-4 h-4" />
          <span>{t.exploreDesigns}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('FABRICS')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-1.5 ${
            tab === 'FABRICS' ? 'bg-[#7653C9] text-white shadow-royal' : 'text-slate-600'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{t.browseFabrics}</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : tab === 'DESIGNS' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {designs.map((d) => (
            <div
              key={d.id}
              className="royal-card overflow-hidden shadow-royal hover:shadow-royal-lg transition-all flex flex-col justify-between border-[#DDD0FF]"
            >
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-black bg-[#29213D] text-white px-2.5 py-0.5 rounded-full uppercase">
                    {d.design_code}
                  </span>
                  <span className="text-[10px] font-bold text-[#7653C9] bg-[#DDD0FF]/40 px-2 py-0.5 rounded-full border border-[#DDD0FF]">
                    {d.category}
                  </span>
                </div>

                <h3 className="font-black text-base text-[#29213D]">{d.title}</h3>
                <p className="text-xs text-slate-500 font-medium">{d.description}</p>
              </div>

              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => handleInquireDesign(d)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-sm transition-all flex items-center justify-center space-x-1.5 active:scale-98"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.whatsappInquiry}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fabrics.map((f) => (
            <div
              key={f.id}
              className="royal-card overflow-hidden shadow-royal hover:shadow-royal-lg transition-all flex flex-col justify-between border-[#DDD0FF]"
            >
              <div>
                <div
                  style={{ backgroundColor: f.color_hex }}
                  className="h-24 p-3 flex justify-between items-end text-white relative"
                >
                  <div className="absolute inset-0 bg-black/15 pointer-events-none" />
                  <span className="relative z-10 text-[11px] font-bold bg-black/40 px-2 py-0.5 rounded-full uppercase">
                    {f.category}
                  </span>
                  <span className="relative z-10 text-xs font-bold bg-white text-[#29213D] px-2 py-0.5 rounded-full">
                    ₹{f.price_per_meter}/m
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-black text-base text-[#29213D]">{f.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">{f.description}</p>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => handleInquireFabric(f)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-sm transition-all flex items-center justify-center space-x-1.5 active:scale-98"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
