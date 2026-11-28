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
  Heart,
  Palette
} from 'lucide-react';

export const PublicCataloguePage: React.FC = () => {
  const { t, language } = useTranslation();
  const [tab, setTab] = useState<'DESIGNS' | 'FABRICS'>('DESIGNS');
  const [designs, setDesigns] = useState<DesignGalleryItem[]>([]);
  const [fabrics, setFabrics] = useState<FabricItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    Promise.all([
      galleryService.list(),
      fabricService.getFabrics(),
    ]).then(([d, f]) => {
      setDesigns(d);
      setFabrics(f);
    }).finally(() => setLoading(false));
  }, []);

  const handleInquireDesign = (design: DesignGalleryItem) => {
    const text = encodeURIComponent(
      `Hello Stitchly Boutique! I am admiring the *${design.title}* (Code: ${design.design_code}) from your public studio showcase. Could you please share bespoke stitching availability and pricing?`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleInquireFabric = (fabric: FabricItem) => {
    const text = encodeURIComponent(
      `Hello Stitchly Boutique! I saw your *${fabric.name}* (${fabric.category}) listed in your boutique collection. Is this fabric in stock for bespoke stitching?`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-16 max-w-5xl mx-auto px-4">
      
      {/* Client Welcome Hero Banner */}
      <div className="studio-card p-6 sm:p-8 bg-gradient-to-r from-[#17243A] via-[#1E2E48] to-[#233653] text-white border border-[#C6A66B]/30 relative overflow-hidden text-center sm:text-left">
        <div className="max-w-xl space-y-2">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-[#E8D9B8] text-xs font-bold border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-[#C6A66B]" />
            <span>Client Bespoke Lookbook</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Designer Patterns & Luxury Fabrics
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
            Browse our signature blouse cuts, neckline styles, and pure South silks. Direct 1-click WhatsApp inquiry with our master tailor.
          </p>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex bg-white p-1 rounded-xl border border-[#E5E7EB] max-w-xs mx-auto shadow-xs">
        <button
          type="button"
          onClick={() => setTab('DESIGNS')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
            tab === 'DESIGNS' ? 'bg-[#17243A] text-[#E8D9B8] shadow-xs' : 'text-[#788394] hover:text-[#17243A]'
          }`}
        >
          <Scissors className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.exploreDesigns}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('FABRICS')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
            tab === 'FABRICS' ? 'bg-[#17243A] text-[#E8D9B8] shadow-xs' : 'text-[#788394] hover:text-[#17243A]'
          }`}
        >
          <Layers className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.browseFabrics}</span>
        </button>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">
          {t.loading}
        </div>
      ) : tab === 'DESIGNS' ? (
        /* Designs Showcase Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {designs.map((d) => (
            <div
              key={d.design_code}
              className="studio-card overflow-hidden hover:shadow-studio transition-all flex flex-col justify-between border border-[#E5E7EB]"
            >
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-[#17243A] text-[#C6A66B]">
                    {d.design_code}
                  </span>
                  <span className="text-[10px] font-bold text-[#788394] uppercase">
                    {d.category}
                  </span>
                </div>

                <h3 className="font-extrabold text-sm text-[#17243A]">
                  {d.title}
                </h3>
                <p className="text-xs text-[#788394] line-clamp-3 leading-relaxed">
                  {d.description}
                </p>
              </div>

              <div className="p-4 pt-1">
                <button
                  type="button"
                  onClick={() => handleInquireDesign(d)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-xs flex items-center justify-center space-x-1.5 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Fabrics Showcase Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {fabrics.map((f) => (
            <div
              key={f.id}
              className="studio-card overflow-hidden hover:shadow-studio transition-all flex flex-col justify-between border border-[#E5E7EB]"
            >
              <div>
                <div
                  className="h-28 w-full p-3 flex items-end justify-between"
                  style={{
                    backgroundColor: f.color_hex,
                    backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,255,255,0.2) 0%, transparent 60%)`
                  }}
                >
                  <span className="px-2 py-0.5 rounded bg-white text-[10px] font-black uppercase text-emerald-800">
                    {f.in_stock ? 'In Stock' : 'On Request'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#17243A] text-[#E8D9B8] text-[10px] font-bold">
                    {f.popularity_score}% Popular
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#C6A66B] uppercase">{f.category}</span>
                    <span className="text-xs font-black text-[#17243A]">₹{f.price_per_meter} / meter</span>
                  </div>
                  <h3 className="font-extrabold text-sm text-[#17243A]">{f.name}</h3>
                  <p className="text-xs text-[#788394] line-clamp-2 leading-relaxed">{f.description}</p>
                </div>
              </div>

              <div className="p-4 pt-1">
                <button
                  type="button"
                  onClick={() => handleInquireFabric(f)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-xs flex items-center justify-center space-x-1.5 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire Availability</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Zero Financial Information Notice */}
      <div className="text-center text-[11px] text-[#788394] pt-6 border-t border-[#E5E7EB]">
        <span>Stitchly Boutique Client Showcase • Direct Consultation Available via WhatsApp</span>
      </div>

    </div>
  );
};
