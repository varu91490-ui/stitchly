import React, { useState, useEffect } from 'react';
import { inventoryService } from '../services/inventory';
import { InventoryItem } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Package,
  Plus,
  AlertTriangle,
  Minus,
  Check,
  X,
  Search,
  Filter
} from 'lucide-react';

export const InventoryPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [loading, setLoading] = useState<boolean>(true);

  // Add Item Modal
  const [showModal, setShowModal] = useState<boolean>(false);
  const [itemName, setItemName] = useState<string>('');
  const [category, setCategory] = useState<string>('THREAD');
  const [quantity, setQuantity] = useState<string>('10');
  const [unit, setUnit] = useState<string>('spools');
  const [minThreshold, setMinThreshold] = useState<string>('5');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const loadInventory = async (cat: string) => {
    try {
      setLoading(true);
      const data = await inventoryService.getInventory(cat);
      setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory(selectedCategory);
  }, [selectedCategory]);

  const handleAdjustQuantity = async (id: number, delta: number) => {
    try {
      await inventoryService.adjustQuantity(id, delta);
      loadInventory(selectedCategory);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await inventoryService.createItem({
        item_name: itemName.trim(),
        category,
        quantity: parseFloat(quantity) || 0,
        unit,
        min_threshold: parseFloat(minThreshold) || 5,
      });
      setShowModal(false);
      setItemName('');
      loadInventory(selectedCategory);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const categories = [
    { key: 'ALL', label: 'All Items' },
    { key: 'THREAD', label: 'Threads' },
    { key: 'ZIP', label: 'Zips' },
    { key: 'LINING', label: 'Linings' },
    { key: 'HOOK', label: 'Hooks' },
    { key: 'LACE', label: 'Laces & Latkans' },
    { key: 'ACCESSORY', label: 'Accessories' },
  ];

  const lowStockCount = items.filter((i) => i.is_low_stock).length;

  return (
    <div className="space-y-4 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <Package className="w-6 h-6 text-[#7653C9]" />
            <span>{t.inventoryTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">{t.appTagline}</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-2xl font-black text-xs sm:text-sm shadow-royal flex items-center space-x-1.5 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>{t.addItem}</span>
        </button>
      </div>

      {/* Low Stock Alert Banner */}
      {lowStockCount > 0 && (
        <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between text-amber-900 text-xs font-bold">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>{lowStockCount} items below minimum threshold! Restock advised before festival rush.</span>
          </div>
          <span className="bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full text-[10px] font-black uppercase">
            Alert
          </span>
        </div>
      )}

      {/* Category Filter Pills */}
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

      {/* Inventory Items List */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : items.length === 0 ? (
        <div className="royal-card p-8 text-center text-slate-400 font-medium">
          No inventory items recorded.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((it) => (
            <div
              key={it.id}
              className={`royal-card p-4 shadow-sm border transition-all flex flex-col justify-between ${
                it.is_low_stock ? 'border-amber-300 bg-amber-50/20' : 'border-[#DDD0FF]'
              }`}
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className="min-w-0 pr-2">
                    <span className="text-[10px] font-black text-[#7653C9] uppercase tracking-wider block">
                      {it.category}
                    </span>
                    <h3 className="font-black text-sm text-[#29213D] truncate">{it.item_name}</h3>
                  </div>

                  {it.is_low_stock && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex-shrink-0">
                      Low Stock
                    </span>
                  )}
                </div>

                <div className="flex items-baseline space-x-2 mt-2">
                  <span className="text-2xl font-black text-[#29213D]">{it.quantity}</span>
                  <span className="text-xs font-semibold text-slate-500">{it.unit}</span>
                  <span className="text-[11px] text-slate-400 ml-auto">
                    Min alert: {it.min_threshold} {it.unit}
                  </span>
                </div>
              </div>

              {/* Quick Stepper Buttons (+ / -) */}
              <div className="flex items-center justify-end space-x-2 mt-3 pt-2.5 border-t border-[#DDD0FF]/40">
                <span className="text-xs text-slate-400 font-semibold mr-auto">{t.adjustStock}:</span>
                <button
                  type="button"
                  onClick={() => handleAdjustQuantity(it.id, -1)}
                  className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold active:scale-95 transition-all"
                  title="Deduct 1"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAdjustQuantity(it.id, 1)}
                  className="w-8 h-8 rounded-xl bg-[#7653C9] hover:bg-[#603FA8] text-white flex items-center justify-center font-bold active:scale-95 transition-all shadow-sm"
                  title="Add 1"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAdjustQuantity(it.id, 5)}
                  className="px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold active:scale-95 transition-all shadow-sm"
                  title="Add Pack (+5)"
                >
                  +5
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Item Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29213D]/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-royal-lg p-6 border border-[#DDD0FF] space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base sm:text-lg font-black text-[#29213D] flex items-center space-x-2">
                <Package className="w-5 h-5 text-[#7653C9]" />
                <span>{t.addItem}</span>
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreateItem} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  Item Name *
                </label>
                <input
                  type="text"
                  required
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="e.g. Invisible Concealed Zips 12-inch"
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#29213D] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-semibold text-[#29213D]"
                  >
                    <option value="THREAD">Thread</option>
                    <option value="ZIP">Zip</option>
                    <option value="LINING">Lining</option>
                    <option value="HOOK">Hook</option>
                    <option value="LACE">Lace & Latkan</option>
                    <option value="ACCESSORY">Accessory</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213D] mb-1">
                    Unit
                  </label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="spools / units / meters"
                    className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-semibold text-[#29213D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#29213D] mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213D] mb-1">
                    Low Stock Threshold
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={minThreshold}
                    onChange={(e) => setMinThreshold(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D]"
                  />
                </div>
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2.5 rounded-xl bg-[#7653C9] hover:bg-[#603FA8] text-white text-xs font-black shadow-royal transition-all"
                >
                  {submitting ? t.loading : t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
