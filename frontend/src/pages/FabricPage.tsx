import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fabricService } from '../services/fabrics';
import { FabricItem } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Layers,
  Search,
  Plus,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Sparkles,
  Edit2,
  Trash2,
  X
} from 'lucide-react';

export const FabricPage: React.FC = () => {
  const { t, language } = useTranslation();
  const navigate = useNavigate();

  const [fabrics, setFabrics] = useState<FabricItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Add / Edit Modal
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingFabric, setEditingFabric] = useState<FabricItem | null>(null);
  const [formName, setFormName] = useState<string>('');
  const [formCategory, setFormCategory] = useState<string>('Silk');
  const [formColorHex, setFormColorHex] = useState<string>('#8B1E3F');
  const [formPrice, setFormPrice] = useState<string>('500');
  const [formInStock, setFormInStock] = useState<boolean>(true);
  const [formDesc, setFormDesc] = useState<string>('');
  const [formCare, setFormCare] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const fetchFabrics = async () => {
    try {
      setLoading(true);
      const data = await fabricService.getFabrics(selectedCategory === 'all' ? undefined : selectedCategory);
      setFabrics(data);
    } catch (err) {
      console.error('Failed to load fabrics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFabrics();
  }, [selectedCategory]);

  const handleOpenAdd = () => {
    setEditingFabric(null);
    setFormName('');
    setFormCategory('Silk');
    setFormColorHex('#8B1E3F');
    setFormPrice('500');
    setFormInStock(true);
    setFormDesc('');
    setFormCare('');
    setModalOpen(true);
  };

  const handleOpenEdit = (f: FabricItem) => {
    setEditingFabric(f);
    setFormName(f.name);
    setFormCategory(f.category);
    setFormColorHex(f.color_hex);
    setFormPrice(String(f.price_per_meter));
    setFormInStock(f.in_stock);
    setFormDesc(f.description || '');
    setFormCare(f.care_instructions || '');
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm(language === 'kn' ? 'ಈ ಫ್ಯಾಬ್ರಿಕ್ ಅಳಿಸಲು ಖಚಿತವೇ?' : 'Are you sure you want to delete this fabric?')) return;
    try {
      await fabricService.deleteFabric(id);
      fetchFabrics();
    } catch (err: any) {
      alert(err.message || 'Failed to delete fabric');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSubmitting(true);
    try {
      if (editingFabric) {
        await fabricService.updateFabric(editingFabric.id, {
          name: formName.trim(),
          category: formCategory,
          color_hex: formColorHex,
          price_per_meter: parseFloat(formPrice) || 0,
          in_stock: formInStock,
          description: formDesc.trim() || undefined,
          care_instructions: formCare.trim() || undefined,
        });
      } else {
        await fabricService.createFabric({
          name: formName.trim(),
          category: formCategory,
          color_hex: formColorHex,
          price_per_meter: parseFloat(formPrice) || 0,
          in_stock: formInStock,
          popularity_score: 85,
          description: formDesc.trim() || undefined,
          care_instructions: formCare.trim() || undefined,
        });
      }
      setModalOpen(false);
      fetchFabrics();
    } catch (err: any) {
      alert(err.message || 'Failed to save fabric entry');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOrderWithMaterial = (fabric: FabricItem) => {
    navigate(`/orders/new?fabric=${encodeURIComponent(fabric.name + ' (' + fabric.category + ' @ ₹' + fabric.price_per_meter + '/m)')}`);
  };

  const handleWhatsAppEnquiry = (fabric: FabricItem) => {
    const text = encodeURIComponent(
      `Hello Stitchly Boutique! I am interested in inquiring about the availability of *${fabric.name}* (${fabric.category}) listed at Rs. ${fabric.price_per_meter}/meter for bespoke stitching.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const filteredFabrics = fabrics.filter((f) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      f.name.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q) ||
      (f.description && f.description.toLowerCase().includes(q))
    );
  });

  const categories = [
    'all',
    'Cotton',
    'Silk',
    'Banarasi Silk',
    'Chiffon',
    'Georgette',
    'Velvet',
    'Linen',
    'Satin',
    'Crepe',
    'Organza',
    'Net',
    'Rayon',
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <Layers className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.fabricsTitle}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {language === 'kn'
              ? 'ಪ್ರೀಮಿಯಂ ಸಿಲ್ಕ್, ಕಾಟನ್, ಬ್ರೊಕೇಡ್ ಮತ್ತು ಆರ್ಗಾಂಜಾ ಬಟ್ಟೆಗಳ ಸಂಗ್ರಹ'
              : 'Curated catalogue of premium bridal silks, handlooms, brocades, and sheer organza swatches'}
          </p>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold shadow-sm transition-all border border-[#C6A66B]/30"
        >
          <Plus className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.addNewFabric}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="studio-card p-3 sm:p-4 space-y-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Category Chips */}
          <div className="flex space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#17243A] text-[#E8D9B8] shadow-sm'
                    : 'bg-[#F5F4F0] text-[#202B3C] hover:bg-slate-200'
                }`}
              >
                {cat === 'all' ? t.allFabrics : cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 flex-shrink-0">
            <Search className="w-4 h-4 text-[#788394] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchFabrics}
              className="w-full pl-9 pr-3 py-1.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            />
          </div>
        </div>
      </div>

      {/* Fabric Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">
          {t.loading}
        </div>
      ) : filteredFabrics.length === 0 ? (
        <div className="py-20 text-center studio-card p-8">
          <Layers className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-[#202B3C]">{t.noFabricsFound}</p>
          <p className="text-xs text-[#788394] mt-1">Try selecting another category or clear search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredFabrics.map((fabric) => (
            <div
              key={fabric.id}
              className="studio-card overflow-hidden hover:shadow-studio-lg transition-all group flex flex-col justify-between border border-[#E5E7EB] hover:border-[#C6A66B]/50"
            >
              <div>
                {/* Fabric Visual Swatch */}
                <div
                  className="h-32 sm:h-36 w-full relative flex items-end p-3 overflow-hidden"
                  style={{
                    backgroundColor: fabric.color_hex,
                    backgroundImage: `
                      radial-gradient(circle at 20% 30%, rgba(255,255,255,0.2) 0%, transparent 60%),
                      linear-gradient(135deg, rgba(0,0,0,0.1) 25%, transparent 25%),
                      linear-gradient(225deg, rgba(0,0,0,0.1) 25%, transparent 25%)
                    `,
                    backgroundSize: '100% 100%, 16px 16px, 16px 16px'
                  }}
                >
                  {/* Subtle weave pattern overlay */}
                  <div className="absolute inset-0 bg-black/10 backdrop-blur-[0.5px]" />

                  {/* Stock Status Pill */}
                  <div className="relative z-10 flex items-center justify-between w-full">
                    {fabric.in_stock ? (
                      <span className="px-2 py-0.5 rounded-md bg-white/95 text-emerald-800 text-[10px] font-black uppercase tracking-wider flex items-center space-x-1 shadow-xs">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>{t.inStock}</span>
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md bg-white/95 text-rose-800 text-[10px] font-black uppercase tracking-wider flex items-center space-x-1 shadow-xs">
                        <AlertCircle className="w-3 h-3 text-rose-600" />
                        <span>{t.outOfStock}</span>
                      </span>
                    )}

                    {/* Popularity Badge */}
                    <span className="px-2 py-0.5 rounded-md bg-[#17243A]/90 text-[#E8D9B8] text-[10px] font-bold flex items-center space-x-1 border border-[#C6A66B]/30 shadow-xs">
                      <Sparkles className="w-3 h-3 text-[#C6A66B]" />
                      <span>{fabric.popularity_score}% Popular</span>
                    </span>
                  </div>

                  {/* Edit / Delete overlay buttons for Tailor */}
                  <div className="absolute top-2.5 right-2.5 flex items-center space-x-1 z-10">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(fabric)}
                      className="p-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-700 hover:text-[#17243A] shadow-xs"
                      title="Edit Fabric"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    {fabric.user_id && (
                      <button
                        type="button"
                        onClick={() => handleDelete(fabric.id)}
                        className="p-1.5 rounded-lg bg-white/90 hover:bg-rose-50 text-slate-700 hover:text-rose-600 shadow-xs"
                        title="Delete Fabric"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Fabric Details */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#C6A66B] uppercase tracking-wide">
                      {fabric.category}
                    </span>
                    <span className="text-sm font-black text-[#17243A]">
                      ₹{fabric.price_per_meter} <span className="text-[10px] font-medium text-[#788394]">/ meter</span>
                    </span>
                  </div>

                  <h3 className="font-extrabold text-sm text-[#17243A] group-hover:text-[#C6A66B] transition-colors">
                    {fabric.name}
                  </h3>

                  <p className="text-xs text-[#788394] line-clamp-2 leading-relaxed">
                    {fabric.description || 'Premium bespoke tailoring fabric.'}
                  </p>

                  {fabric.care_instructions && (
                    <p className="text-[11px] text-slate-500 font-medium">
                      🧼 <span className="italic">{fabric.care_instructions}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-4 pb-4 pt-1 flex items-center space-x-2">
                {fabric.in_stock ? (
                  <button
                    type="button"
                    onClick={() => handleOrderWithMaterial(fabric)}
                    className="flex-1 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center space-x-1"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#C6A66B]" />
                    <span>{t.orderWithMaterial}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleWhatsAppEnquiry(fabric)}
                    className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center space-x-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{t.enquireAvailability}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Fabric Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <span className="font-extrabold text-sm text-[#17243A]">
                {editingFabric ? 'Edit Fabric Entry' : t.addNewFabric}
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Fabric Name *
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                  placeholder="e.g. Pure Mysore Crepe Silk"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Category *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                  >
                    {categories.filter(c => c !== 'all').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Price / Meter (₹) *
                  </label>
                  <input
                    type="number"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    required
                    min="0"
                    step="10"
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Swatch Color Hex
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={formColorHex}
                      onChange={(e) => setFormColorHex(e.target.value)}
                      className="w-9 h-9 rounded-lg border border-[#E5E7EB] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formColorHex}
                      onChange={(e) => setFormColorHex(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-mono font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Stock Availability
                  </label>
                  <div className="flex items-center space-x-2 mt-2">
                    <input
                      type="checkbox"
                      id="in_stock_check"
                      checked={formInStock}
                      onChange={(e) => setFormInStock(e.target.checked)}
                      className="w-4 h-4 text-[#17243A] rounded border-slate-300 focus:ring-[#C6A66B]"
                    />
                    <label htmlFor="in_stock_check" className="text-xs font-bold text-[#202B3C] cursor-pointer">
                      In Stock / Available
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Description
                </label>
                <textarea
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  rows={2}
                  placeholder="Weave texture, recommended garments, drape quality..."
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Care Instructions
                </label>
                <input
                  type="text"
                  value={formCare}
                  onChange={(e) => setFormCare(e.target.value)}
                  placeholder="e.g. Dry clean only, Cool iron"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                />
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2.5 rounded-xl bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white text-xs font-black shadow-sm transition-all"
                >
                  {submitting ? t.loading : t.confirm}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
