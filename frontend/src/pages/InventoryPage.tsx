import React, { useState, useEffect } from 'react';
import { inventoryService } from '../services/inventory';
import { InventoryItem } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Boxes,
  Search,
  Plus,
  AlertTriangle,
  CheckCircle2,
  Edit2,
  Trash2,
  X,
  PackageCheck,
  TrendingDown,
  Layers,
  ArrowUpDown
} from 'lucide-react';

export const InventoryPage: React.FC = () => {
  const { t, language } = useTranslation();

  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Modal State
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [formName, setFormName] = useState<string>('');
  const [formCategory, setFormCategory] = useState<string>('THREAD');
  const [formQuantity, setFormQuantity] = useState<string>('10');
  const [formUnit, setFormUnit] = useState<string>('pieces');
  const [formThreshold, setFormThreshold] = useState<string>('5');
  const [formCost, setFormCost] = useState<string>('50');
  const [saving, setSaving] = useState<boolean>(false);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await inventoryService.getInventory(selectedCategory === 'ALL' ? undefined : selectedCategory);
      setItems(data);
    } catch (err) {
      console.error('Failed to load inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [selectedCategory]);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormName('');
    setFormCategory('THREAD');
    setFormQuantity('10');
    setFormUnit('spools');
    setFormThreshold('5');
    setFormCost('45');
    setModalOpen(true);
  };

  const handleOpenEdit = (it: InventoryItem) => {
    setEditingItem(it);
    setFormName(it.item_name);
    setFormCategory(it.category);
    setFormQuantity(String(it.quantity));
    setFormUnit(it.unit);
    setFormThreshold(String(it.min_threshold));
    setFormCost(String(it.unit_cost));
    setModalOpen(true);
  };

  const handleAdjust = async (id: number, delta: number) => {
    try {
      const updated = await inventoryService.adjustQuantity(id, delta);
      setItems((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (err: any) {
      alert(err.message || 'Failed to adjust stock');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm(language === 'kn' ? 'ಈ ದಾಸ್ತಾನು ವಸ್ತುವನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ?' : 'Are you sure you want to delete this inventory item?')) return;
    try {
      await inventoryService.deleteItem(id);
      fetchItems();
    } catch (err: any) {
      alert(err.message || 'Failed to delete item');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSaving(true);
    try {
      if (editingItem) {
        await inventoryService.updateItem(editingItem.id, {
          item_name: formName.trim(),
          category: formCategory,
          quantity: parseFloat(formQuantity) || 0,
          unit: formUnit.trim(),
          min_threshold: parseFloat(formThreshold) || 0,
          unit_cost: parseFloat(formCost) || 0,
        });
      } else {
        await inventoryService.createItem({
          item_name: formName.trim(),
          category: formCategory,
          quantity: parseFloat(formQuantity) || 0,
          unit: formUnit.trim(),
          min_threshold: parseFloat(formThreshold) || 0,
          unit_cost: parseFloat(formCost) || 0,
        });
      }
      setModalOpen(false);
      fetchItems();
    } catch (err: any) {
      alert(err.message || 'Failed to save inventory item');
    } finally {
      setSaving(false);
    }
  };

  const filteredItems = items.filter((it) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      it.item_name.toLowerCase().includes(q) ||
      it.category.toLowerCase().includes(q) ||
      it.unit.toLowerCase().includes(q)
    );
  });

  const lowStockCount = items.filter((it) => it.is_low_stock).length;
  const totalStockValue = items.reduce((acc, it) => acc + (it.quantity * it.unit_cost), 0);

  const categories = [
    { key: 'ALL', label: 'All Supplies' },
    { key: 'THREAD', label: 'Threads (ದಾರಗಳು)' },
    { key: 'BUTTON', label: 'Buttons (ಗುಂಡಿಗಳು)' },
    { key: 'ZIPPER', label: 'Zippers (ಜಿಪ್ಗಳು)' },
    { key: 'LINING', label: 'Linings (ಲೈನಿಂಗ್)' },
    { key: 'HOOK', label: 'Hooks & Clasps' },
    { key: 'LACE', label: 'Lace & Borders' },
    { key: 'EMBROIDERY', label: 'Embroidery' },
    { key: 'SUPPLY', label: 'Needles & Tools' },
    { key: 'FABRIC', label: 'Liners & Canvas' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <Boxes className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.inventoryTitle}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {language === 'kn'
              ? 'ಹೊಲಿಗೆ ದಾರಗಳು, ಜಿಪ್ಗಳು, ಬಟನ್‌ಗಳು ಹಾಗೂ ಇತರೆ ಅಗತ್ಯ ಪರಿಕರಗಳ ದಾಸ್ತಾನು ನಿರ್ವಹಣೆ'
              : 'Haberdashery, sewing consumables, threads, trims & hardware stock register'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold shadow-sm transition-all border border-[#C6A66B]/30 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.addInventoryItem}</span>
        </button>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="studio-card p-4 flex items-center justify-between border-l-4 border-l-[#17243A]">
          <div>
            <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">
              Total Managed Items
            </span>
            <span className="text-xl font-black text-[#17243A] mt-0.5 block">
              {items.length} SKUs
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#F5F4F0] text-[#17243A] flex items-center justify-center">
            <Boxes className="w-5 h-5 text-[#C6A66B]" />
          </div>
        </div>

        <div className="studio-card p-4 flex items-center justify-between border-l-4 border-l-rose-500">
          <div>
            <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">
              {t.lowStockAlerts}
            </span>
            <span className="text-xl font-black text-rose-600 mt-0.5 block">
              {lowStockCount} Items
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="studio-card p-4 flex items-center justify-between border-l-4 border-l-[#C6A66B]">
          <div>
            <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">
              Estimated Inventory Valuation
            </span>
            <span className="text-xl font-black text-[#17243A] mt-0.5 block">
              ₹{totalStockValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#FAF5EA] text-[#C6A66B] flex items-center justify-center">
            <PackageCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="studio-card p-3 sm:p-4 space-y-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Category Chips */}
          <div className="flex space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat.key
                    ? 'bg-[#17243A] text-[#E8D9B8] shadow-sm'
                    : 'bg-[#F5F4F0] text-[#202B3C] hover:bg-slate-200'
                }`}
              >
                {cat.label}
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
              placeholder="Search supplies by name, category..."
              className="w-full pl-9 pr-3 py-1.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            />
          </div>
        </div>
      </div>

      {/* Items List */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">
          {t.loading}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="py-20 text-center studio-card p-8">
          <Boxes className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-[#202B3C]">No inventory items found</p>
          <p className="text-xs text-[#788394] mt-1">Try selecting another category or add a new stock supply.</p>
        </div>
      ) : (
        <div className="studio-card overflow-hidden border border-[#E5E7EB]">
          
          {/* Desktop Table View */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F5F4F0] border-b border-[#E5E7EB] text-[#788394] uppercase tracking-wider font-extrabold text-[10px]">
                <tr>
                  <th className="py-3 px-4">Item Details</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-center">In-Stock Quantity</th>
                  <th className="py-3 px-4 text-center">Threshold</th>
                  <th className="py-3 px-4 text-right">Unit Cost</th>
                  <th className="py-3 px-4 text-center">Quick Adjust</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    
                    {/* Item Name & Status */}
                    <td className="py-3.5 px-4 font-bold text-[#17243A]">
                      <div className="flex items-center space-x-2">
                        {item.is_low_stock && (
                          <span
                            className="w-2 h-2 rounded-full bg-rose-500 animate-pulse flex-shrink-0"
                            title="Low Stock Warning"
                          />
                        )}
                        <span className="text-sm font-extrabold">{item.item_name}</span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FAF5EA] text-[#C6A66B] border border-[#C6A66B]/30">
                        {item.category}
                      </span>
                    </td>

                    {/* Quantity & Stock Status */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex items-center space-x-1.5">
                        <span className={`text-sm font-black ${item.is_low_stock ? 'text-rose-600' : 'text-[#17243A]'}`}>
                          {item.quantity}
                        </span>
                        <span className="text-[11px] text-[#788394] font-medium">
                          {item.unit}
                        </span>
                      </div>
                    </td>

                    {/* Threshold */}
                    <td className="py-3.5 px-4 text-center text-[#788394] font-medium">
                      {item.min_threshold} {item.unit}
                    </td>

                    {/* Cost */}
                    <td className="py-3.5 px-4 text-right font-black text-[#17243A]">
                      ₹{item.unit_cost}
                    </td>

                    {/* Quick Stepper Adjustment Buttons */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex items-center space-x-1 bg-[#F5F4F0] p-1 rounded-xl border border-[#E5E7EB]">
                        <button
                          type="button"
                          onClick={() => handleAdjust(item.id, -5)}
                          disabled={item.quantity <= 0}
                          className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 text-[#17243A] font-black text-xs disabled:opacity-40"
                          title="Decrease by 5"
                        >
                          -5
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdjust(item.id, -1)}
                          disabled={item.quantity <= 0}
                          className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 text-[#17243A] font-black text-xs disabled:opacity-40"
                          title="Decrease by 1"
                        >
                          -1
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdjust(item.id, 1)}
                          className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 text-[#17243A] font-black text-xs"
                          title="Add 1"
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdjust(item.id, 5)}
                          className="px-2 py-0.5 rounded bg-white hover:bg-slate-200 text-[#17243A] font-black text-xs"
                          title="Add 5"
                        >
                          +5
                        </button>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center space-x-1">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(item)}
                          className="p-1.5 rounded-lg bg-[#F5F4F0] hover:bg-slate-200 text-slate-700"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 rounded-lg bg-[#F5F4F0] hover:bg-rose-50 text-slate-700 hover:text-rose-600"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* Add / Edit Inventory Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden">
            
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <span className="font-extrabold text-sm text-[#17243A]">
                {editingItem ? 'Edit Inventory Item' : t.addInventoryItem}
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
                  Item Name *
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                  placeholder="e.g. Invisible Concealed Zippers (12 inch)"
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
                    <option value="THREAD">Thread</option>
                    <option value="BUTTON">Buttons</option>
                    <option value="ZIPPER">Zippers</option>
                    <option value="LINING">Lining Materials</option>
                    <option value="HOOK">Hooks & Clasps</option>
                    <option value="LACE">Lace & Borders</option>
                    <option value="EMBROIDERY">Embroidery Supplies</option>
                    <option value="SUPPLY">Tools & Needles</option>
                    <option value="FABRIC">Fabric & Canvas</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Measurement Unit *
                  </label>
                  <input
                    type="text"
                    value={formUnit}
                    onChange={(e) => setFormUnit(e.target.value)}
                    required
                    placeholder="spools / pieces / meters"
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={formQuantity}
                    onChange={(e) => setFormQuantity(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Min Alert *
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={formThreshold}
                    onChange={(e) => setFormThreshold(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Unit Cost (₹)
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={formCost}
                    onChange={(e) => setFormCost(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                  />
                </div>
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
                  disabled={saving}
                  className="flex-1 py-2.5 rounded-xl bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white text-xs font-black shadow-sm transition-all"
                >
                  {saving ? t.loading : t.confirm}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
