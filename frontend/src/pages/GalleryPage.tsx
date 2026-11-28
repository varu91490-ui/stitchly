import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { galleryService } from '../services/gallery';
import { DesignGalleryItem } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Palette,
  Search,
  Filter,
  Plus,
  Heart,
  Eye,
  Check,
  ShoppingBag,
  Sparkles,
  X,
  Layers
} from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const { t, language } = useTranslation();
  const navigate = useNavigate();

  const [designs, setDesigns] = useState<DesignGalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('stitchly_fav_designs');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Modal view for large preview
  const [previewDesign, setPreviewDesign] = useState<DesignGalleryItem | null>(null);

  // New Custom Design Modal
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newCode, setNewCode] = useState<string>('');
  const [newTitle, setNewTitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<string>('blouse');
  const [newDesc, setNewDesc] = useState<string>('');
  const [newDifficulty, setNewDifficulty] = useState<string>('Medium');
  const [savingCustom, setSavingCustom] = useState<boolean>(false);

  const fetchDesigns = async () => {
    try {
      setLoading(true);
      const data = await galleryService.list(selectedCategory === 'all' ? undefined : selectedCategory);
      setDesigns(data);
    } catch (err) {
      console.error('Failed to load gallery designs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDesigns();
  }, [selectedCategory]);

  const toggleFavorite = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      localStorage.setItem('stitchly_fav_designs', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const handleApplyToOrder = (design: DesignGalleryItem) => {
    navigate(`/orders/new?design=${encodeURIComponent(design.design_code + ' - ' + design.title)}`);
  };

  const handleCreateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim() || !newTitle.trim()) return;
    setSavingCustom(true);
    try {
      await galleryService.create({
        design_code: newCode.trim().toUpperCase(),
        title: newTitle.trim(),
        category: newCategory,
        description: newDesc.trim() || undefined,
        difficulty_level: newDifficulty,
      });
      setShowAddModal(false);
      setNewCode('');
      setNewTitle('');
      setNewDesc('');
      fetchDesigns();
    } catch (err: any) {
      alert(err.message || 'Failed to create custom design');
    } finally {
      setSavingCustom(false);
    }
  };

  // Filter by search query
  const filteredDesigns = designs.filter((d) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      d.design_code.toLowerCase().includes(q) ||
      d.title.toLowerCase().includes(q) ||
      (d.description && d.description.toLowerCase().includes(q)) ||
      (d.tags && d.tags.toLowerCase().includes(q))
    );
  });

  // Authentic Tailoring Illustration Renderer
  const renderIllustration = (code: string, category: string, isLarge = false) => {
    const sizeClass = isLarge ? "w-full h-64 sm:h-72" : "w-full h-44 sm:h-48";
    
    // Choose dynamic styling based on category and code
    let strokeColor = "#17243A";
    let accentColor = "#C6A66B";
    let fillColor = "#F5F4F0";

    return (
      <div className={`${sizeClass} bg-gradient-to-b from-[#FAF9F5] to-[#F0EEE6] rounded-xl flex items-center justify-center relative p-3 border border-[#E5E7EB] overflow-hidden group-hover:border-[#C6A66B] transition-colors`}>
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full max-h-56 filter drop-shadow-xs transition-transform duration-300 group-hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle background grid guidelines */}
          <line x1="100" y1="10" x2="100" y2="190" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="20" y1="100" x2="180" y2="100" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="3 3" />

          {/* Category A: BLOUSE PATTERNS */}
          {category === 'blouse' && (
            <g>
              {/* Outer Blouse Bodice */}
              <path
                d="M 50 40 L 75 48 C 85 75, 115 75, 125 48 L 150 40 L 165 80 L 140 85 L 145 155 L 55 155 L 60 85 L 35 80 Z"
                fill="#FFFFFF"
                stroke={strokeColor}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Princess Seams / Dart lines */}
              {code === 'BL-109' ? (
                <>
                  <path d="M 68 85 Q 85 110 82 155" stroke={accentColor} strokeWidth="2" strokeDasharray="4 2" />
                  <path d="M 132 85 Q 115 110 118 155" stroke={accentColor} strokeWidth="2" strokeDasharray="4 2" />
                  <circle cx="100" cy="115" r="3" fill={accentColor} />
                </>
              ) : code === 'BL-102' ? (
                /* Bridal Maggam Embroidery */
                <>
                  <path d="M 85 62 Q 100 80 115 62" stroke={accentColor} strokeWidth="2.5" />
                  <circle cx="100" cy="95" r="16" stroke={accentColor} strokeWidth="1.5" strokeDasharray="2 2" />
                  <path d="M 94 95 Q 100 85 106 95 Q 100 105 94 95 Z" fill={accentColor} />
                  <path d="M 55 145 L 145 145" stroke={accentColor} strokeWidth="4" />
                </>
              ) : code === 'BL-107' ? (
                /* Back Cutout & Latkans */
                <>
                  <path d="M 80 70 L 120 70 L 100 110 Z" fill={fillColor} stroke={accentColor} strokeWidth="2" />
                  <path d="M 85 115 L 115 115 L 100 140 Z" fill={fillColor} stroke={accentColor} strokeWidth="2" />
                  <path d="M 95 145 Q 90 170 85 180" stroke={accentColor} strokeWidth="1.5" />
                  <path d="M 105 145 Q 110 170 115 180" stroke={accentColor} strokeWidth="1.5" />
                  <circle cx="85" cy="180" r="3" fill={accentColor} />
                  <circle cx="115" cy="180" r="3" fill={accentColor} />
                </>
              ) : code === 'BL-106' ? (
                /* Peplum Waist */
                <>
                  <path d="M 55 140 Q 100 150 145 140 L 160 175 L 40 175 Z" fill="#F8F6F0" stroke={strokeColor} strokeWidth="2" />
                  <path d="M 75 48 Q 100 90 125 48" stroke={accentColor} strokeWidth="2" />
                </>
              ) : (
                /* Standard Classic Darts & Temple Border */
                <>
                  <path d="M 75 48 Q 100 75 125 48" stroke={accentColor} strokeWidth="2" />
                  <path d="M 80 120 L 80 155" stroke="#9CB3D1" strokeWidth="2" />
                  <path d="M 120 120 L 120 155" stroke="#9CB3D1" strokeWidth="2" />
                  <path d="M 55 150 L 145 150" stroke={accentColor} strokeWidth="3" />
                  <polygon points="65,150 70,144 75,150" fill={accentColor} />
                  <polygon points="85,150 90,144 95,150" fill={accentColor} />
                  <polygon points="105,150 110,144 115,150" fill={accentColor} />
                  <polygon points="125,150 130,144 135,150" fill={accentColor} />
                </>
              )}
            </g>
          )}

          {/* Category B: NECK DESIGNS */}
          {category === 'neck' && (
            <g>
              {/* Shoulders & Upper Bodice */}
              <path
                d="M 35 60 L 70 70 L 130 70 L 165 60 L 155 160 L 45 160 Z"
                fill="#FFFFFF"
                stroke={strokeColor}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Specific Neck Cutout */}
              {code === 'NK-202' ? (
                /* Square Cut */
                <>
                  <path d="M 75 70 L 75 125 L 125 125 L 125 70" stroke={accentColor} strokeWidth="3" fill={fillColor} />
                  <rect x="70" y="65" width="60" height="65" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" fill="none" />
                </>
              ) : code === 'NK-203' ? (
                /* Boat Neck */
                <>
                  <path d="M 60 70 Q 100 85 140 70" stroke={accentColor} strokeWidth="3.5" fill={fillColor} />
                  {/* Pearl Beading dots */}
                  {[68, 80, 92, 100, 108, 120, 132].map((x, i) => (
                    <circle key={i} cx={x} cy={76 - Math.abs(x - 100)*0.1} r="2" fill={accentColor} />
                  ))}
                </>
              ) : code === 'NK-204' ? (
                /* Plunging V */
                <>
                  <path d="M 75 70 L 100 135 L 125 70" stroke={accentColor} strokeWidth="3" fill={fillColor} />
                  <path d="M 75 70 Q 88 100 100 135 Q 112 100 125 70" stroke="#9CB3D1" strokeWidth="1.5" strokeDasharray="3 2" />
                </>
              ) : code === 'NK-206' ? (
                /* Sweetheart */
                <>
                  <path d="M 75 70 C 80 105, 95 115, 100 130 C 105 115, 120 105, 125 70" stroke={accentColor} strokeWidth="3" fill={fillColor} />
                  <circle cx="100" cy="130" r="3" fill={accentColor} />
                </>
              ) : code === 'NK-207' || code === 'NK-208' ? (
                /* High Collar / Mandarin */
                <>
                  <path d="M 80 50 L 120 50 L 125 75 L 75 75 Z" fill={fillColor} stroke={accentColor} strokeWidth="2.5" />
                  <line x1="100" y1="50" x2="100" y2="90" stroke={accentColor} strokeWidth="2" />
                  <circle cx="100" cy="80" r="3" fill={accentColor} />
                </>
              ) : code === 'NK-210' ? (
                /* Potli Button Row */
                <>
                  <path d="M 75 70 Q 100 80 125 70" stroke={accentColor} strokeWidth="2.5" />
                  <line x1="100" y1="75" x2="100" y2="155" stroke={strokeColor} strokeWidth="1.5" />
                  {[85, 97, 109, 121, 133, 145].map((y, i) => (
                    <circle key={i} cx="100" cy={y} r="3" fill={accentColor} stroke="#17243A" strokeWidth="1" />
                  ))}
                </>
              ) : (
                /* Classic Round / U Neck */
                <>
                  <path d="M 75 70 Q 100 125 125 70" stroke={accentColor} strokeWidth="3" fill={fillColor} />
                  <path d="M 72 70 Q 100 130 128 70" stroke="#9CB3D1" strokeWidth="1" strokeDasharray="2 2" />
                </>
              )}
            </g>
          )}

          {/* Category C: SLEEVE DESIGNS */}
          {category === 'sleeve' && (
            <g>
              {code === 'SL-304' ? (
                /* Heritage Puff Sleeve */
                <>
                  {/* Gathered Puff Shoulder */}
                  <path
                    d="M 60 70 C 40 45, 160 45, 140 70 C 170 100, 150 130, 130 140 L 70 140 C 50 130, 30 100, 60 70 Z"
                    fill="#FFFFFF"
                    stroke={strokeColor}
                    strokeWidth="2.5"
                  />
                  {/* Shirring / gathers pleats */}
                  <path d="M 75 60 Q 85 85 90 100" stroke="#9CB3D1" strokeWidth="1.5" />
                  <path d="M 100 55 L 100 95" stroke="#9CB3D1" strokeWidth="1.5" />
                  <path d="M 125 60 Q 115 85 110 100" stroke="#9CB3D1" strokeWidth="1.5" />
                  {/* Zari Cuff band */}
                  <rect x="70" y="140" width="60" height="20" fill="#FAF5EA" stroke={accentColor} strokeWidth="2" />
                  <line x1="70" y1="150" x2="130" y2="150" stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" />
                </>
              ) : code === 'SL-305' ? (
                /* Flared Bell Sleeve */
                <>
                  <path d="M 80 50 L 120 50 L 130 100 L 165 160 L 35 160 L 70 100 Z" fill="#FFFFFF" stroke={strokeColor} strokeWidth="2.5" />
                  <path d="M 35 160 Q 100 175 165 160" stroke={accentColor} strokeWidth="2.5" fill="none" />
                  <path d="M 50 130 Q 100 145 150 130" stroke="#9CB3D1" strokeWidth="1.5" strokeDasharray="3 3" />
                </>
              ) : code === 'SL-303' ? (
                /* Long Churidar Sleeve */
                <>
                  <path d="M 75 40 L 125 40 L 120 110 L 115 170 L 85 170 L 80 110 Z" fill="#FFFFFF" stroke={strokeColor} strokeWidth="2.5" />
                  {/* Churi gathers at wrist */}
                  <path d="M 83 140 Q 100 145 117 140" stroke={accentColor} strokeWidth="2" />
                  <path d="M 84 150 Q 100 155 116 150" stroke={accentColor} strokeWidth="2" />
                  <path d="M 85 160 Q 100 165 115 160" stroke={accentColor} strokeWidth="2" />
                </>
              ) : code === 'SL-308' ? (
                /* Petal Tulip Sleeve */
                <>
                  <path d="M 75 50 C 60 70, 70 120, 115 125 L 125 50 Z" fill="#FFFFFF" stroke={strokeColor} strokeWidth="2" />
                  <path d="M 125 50 C 140 70, 130 120, 85 125 L 75 50 Z" fill="#F8F6F0" stroke={accentColor} strokeWidth="2" />
                </>
              ) : (
                /* Classic Elbow or Short with Border */
                <>
                  <path d="M 75 45 L 125 45 L 120 130 L 80 130 Z" fill="#FFFFFF" stroke={strokeColor} strokeWidth="2.5" />
                  <rect x="80" y="115" width="40" height="15" fill="#FAF5EA" stroke={accentColor} strokeWidth="2" />
                  <line x1="80" y1="122" x2="120" y2="122" stroke={accentColor} strokeWidth="1" strokeDasharray="2 2" />
                </>
              )}
            </g>
          )}

          {/* Design Code Stamp */}
          <g transform="translate(14, 185)">
            <rect width="45" height="15" rx="3" fill="#17243A" />
            <text x="22" y="11" fill="#C6A66B" fontSize="9" fontWeight="bold" textAnchor="middle">
              {code}
            </text>
          </g>
        </svg>

        {/* Favorite Heart Button */}
        <button
          type="button"
          onClick={(e) => toggleFavorite(code, e)}
          className={`absolute top-2.5 right-2.5 p-1.5 rounded-full border transition-all ${
            favorites.has(code)
              ? 'bg-rose-50 border-rose-200 text-rose-600'
              : 'bg-white/90 border-[#E5E7EB] text-slate-400 hover:text-rose-500'
          }`}
          title="Save as Favorite"
        >
          <Heart className={`w-3.5 h-3.5 ${favorites.has(code) ? 'fill-rose-500' : ''}`} />
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <Palette className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.galleryTitle}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {language === 'kn'
              ? '30 ಕ್ಕೂ ಹೆಚ್ಚು ವೃತ್ತಿಪರ ಬ್ಲೌಸ್, ನೆಕ್ ಮತ್ತು ಸ್ಲೀವ್ ವಿನ್ಯಾಸ ಮಾದರಿಗಳು'
              : 'Curated library of 30+ bespoke blouse, neckline, and sleeve designs'}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold shadow-sm transition-all border border-[#C6A66B]/30"
          >
            <Plus className="w-4 h-4 text-[#C6A66B]" />
            <span>{t.addNewDesign}</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="studio-card p-3 sm:p-4 flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Category Filter Pills */}
        <div className="flex space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {[
            { id: 'all', label: t.allCategories, count: designs.length },
            { id: 'blouse', label: t.categoryBlouse, count: designs.filter(d => d.category === 'blouse').length },
            { id: 'neck', label: t.categoryNeck, count: designs.filter(d => d.category === 'neck').length },
            { id: 'sleeve', label: t.categorySleeve, count: designs.filter(d => d.category === 'sleeve').length },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-[#17243A] text-[#E8D9B8] shadow-sm'
                  : 'bg-[#F5F4F0] text-[#202B3C] hover:bg-slate-200'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                selectedCategory === cat.id ? 'bg-[#C6A66B] text-[#17243A]' : 'bg-slate-300 text-slate-700'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#788394] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchDesigns}
            className="w-full pl-9 pr-3 py-1.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
          />
        </div>
      </div>

      {/* Grid of Designs */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">
          {t.loading}
        </div>
      ) : filteredDesigns.length === 0 ? (
        <div className="py-20 text-center studio-card p-8">
          <Palette className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-[#202B3C]">{t.noDesignsFound}</p>
          <p className="text-xs text-[#788394] mt-1">Try clearing your search query or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredDesigns.map((item) => (
            <div
              key={item.design_code}
              className="studio-card overflow-hidden hover:shadow-studio-lg transition-all group flex flex-col justify-between border border-[#E5E7EB] hover:border-[#C6A66B]/50"
            >
              <div>
                {/* Visual Tailoring Card */}
                <div
                  className="cursor-pointer"
                  onClick={() => setPreviewDesign(item)}
                  title="Click to view full-scale design"
                >
                  {renderIllustration(item.design_code, item.category)}
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FAF5EA] text-[#C6A66B] border border-[#C6A66B]/30">
                      {item.difficulty_level}
                    </span>
                    <span className="text-[11px] font-bold text-[#788394] uppercase tracking-wide">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-sm text-[#17243A] group-hover:text-[#C6A66B] transition-colors leading-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#788394] line-clamp-2 leading-relaxed">
                    {item.description || 'Tailored bespoke tailoring design pattern.'}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-4 pb-4 pt-1 flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setPreviewDesign(item)}
                  className="flex-1 py-2 bg-[#F5F4F0] hover:bg-[#E8D9B8]/40 text-[#202B3C] hover:text-[#17243A] rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-1 border border-[#E5E7EB]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{language === 'kn' ? 'ದೊಡ್ಡ ನೋಟ' : 'Inspect'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyToOrder(item)}
                  className="flex-1 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center space-x-1"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>{t.applyToOrder}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Large Preview Modal */}
      {previewDesign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-[#17243A] text-[#C6A66B]">
                  {previewDesign.design_code}
                </span>
                <span className="text-xs font-bold text-[#788394] uppercase">
                  {previewDesign.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDesign(null)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4">
              {/* Full Scale Illustration */}
              {renderIllustration(previewDesign.design_code, previewDesign.category, true)}

              <div>
                <h3 className="text-lg font-black text-[#17243A]">
                  {previewDesign.title}
                </h3>
                <p className="text-xs text-[#788394] mt-1 leading-relaxed">
                  {previewDesign.description}
                </p>
              </div>

              {previewDesign.tags && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#788394] block mb-1">
                    Design Elements & Tags:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {previewDesign.tags.split(',').map((tag, i) => (
                      <span key={i} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF5EA] text-[#C6A66B] border border-[#C6A66B]/30">
                        #{tag.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-[#E5E7EB] bg-[#F5F4F0] flex items-center justify-between space-x-3">
              <button
                type="button"
                onClick={(e) => toggleFavorite(previewDesign.design_code, e)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 border ${
                  favorites.has(previewDesign.design_code)
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-white border-[#E5E7EB] text-[#202B3C]'
                }`}
              >
                <Heart className={`w-4 h-4 ${favorites.has(previewDesign.design_code) ? 'fill-rose-500' : ''}`} />
                <span>{favorites.has(previewDesign.design_code) ? 'Saved' : 'Save Favorite'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleApplyToOrder(previewDesign);
                  setPreviewDesign(null);
                }}
                className="flex-1 py-2.5 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-black shadow-sm transition-all flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#C6A66B]" />
                <span>{t.applyToOrder}</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Add Custom Design Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <span className="font-extrabold text-sm text-[#17243A]">{t.addNewDesign}</span>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustom} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Design Code (e.g. CUST-501) *
                </label>
                <input
                  type="text"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  required
                  placeholder="CUST-01"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Design Title *
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  placeholder="e.g. Royal Gota Patti Cutwork"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                  >
                    <option value="blouse">Blouse Pattern</option>
                    <option value="neck">Neck Design</option>
                    <option value="sleeve">Sleeve Design</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Difficulty Level
                  </label>
                  <select
                    value={newDifficulty}
                    onChange={(e) => setNewDifficulty(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Bridal">Bridal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Description & Tailoring Notes
                </label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={3}
                  placeholder="Styling details, recommended fabrics, stitch instructions..."
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={savingCustom}
                  className="flex-1 py-2.5 rounded-xl bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white text-xs font-black shadow-sm transition-all"
                >
                  {savingCustom ? t.loading : t.confirm}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
