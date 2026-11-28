import React, { useState, useEffect } from 'react';
import { expenseService } from '../services/expenses';
import { Expense } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import { Receipt, Plus, IndianRupee, Tag, Check, Calendar } from 'lucide-react';

export const ExpensesPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categorySummary, setCategorySummary] = useState<any[]>([]);
  const [totalExpenseMonth, setTotalExpenseMonth] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const expenseCategories = [
    language === 'kn' ? 'ದಾರ ಮತ್ತು ಸಾಮಗ್ರಿಗಳು' : language === 'hi' ? 'धागा व सिलाई सामग्री' : 'Threads, Zips & Notions',
    language === 'kn' ? 'ವಿದ್ಯುತ್ ಬಿಲ್' : language === 'hi' ? 'बिजली बिल' : 'Electricity Bill',
    language === 'kn' ? 'ಅಂಗಡಿ ಬಾಡಿಗೆ' : language === 'hi' ? 'दुकान का किराया' : 'Shop Rent',
    language === 'kn' ? 'ಯಂತ್ರ ರಿಪೇರಿ & ಆಯಿಲಿಂಗ್' : language === 'hi' ? 'मशीन मरम्मत व ऑयल' : 'Machine Maintenance',
    language === 'kn' ? 'ಇತರೆ ಖರ್ಚುಗಳು' : language === 'hi' ? 'अन्य खर्च' : 'Miscellaneous Studio Expenses',
  ];

  // New Expense Form State
  const [category, setCategory] = useState<string>(expenseCategories[0]);
  const [amount, setAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [list, sum] = await Promise.all([
        expenseService.list(),
        expenseService.getSummary(),
      ]);
      setExpenses(list);
      setCategorySummary(sum.category_breakdown || []);
      setTotalExpenseMonth(sum.total_expense || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) {
      setError(language === 'kn' ? 'ಸರಿಯಾದ ಖರ್ಚಿನ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ' : 'Please enter a valid expense amount');
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      await expenseService.create(category, amt, description || undefined);
      setAmount('');
      setDescription('');
      loadData();
    } catch (err: any) {
      setError(err.message || 'Failed to record expense');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-2xl mx-auto">
      
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
          <Receipt className="w-6 h-6 text-[#C6A66B]" />
          <span>{t.expensesTitle}</span>
        </h2>
        <p className="text-xs text-[#788394] font-medium mt-0.5">
          {language === 'kn'
            ? 'ದೈನಂದಿನ ಅಂಗಡಿ ಖರ್ಚುಗಳು, ದಾರ, ವಿದ್ಯುತ್ ಹಾಗೂ ನಿರ್ವಹಣಾ ವೆಚ್ಚಗಳು'
            : 'Track studio operational expenses, haberdashery supplies, rent & utilities'}
        </p>
      </div>

      {/* Monthly Expense Card */}
      <div className="studio-card p-6 bg-gradient-to-r from-[#17243A] to-[#233653] text-white border border-[#C6A66B]/30 flex justify-between items-center">
        <div>
          <span className="text-[11px] font-bold text-[#E8D9B8] uppercase tracking-wider block">
            {language === 'kn' ? 'ಈ ತಿಂಗಳ ಒಟ್ಟು ಖರ್ಚು' : "This Month's Documented Expenses"}
          </span>
          <p className="text-3xl font-black text-white mt-1">₹{totalExpenseMonth.toLocaleString('en-IN')}</p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
          <Receipt className="w-6 h-6 text-[#C6A66B]" />
        </div>
      </div>

      {/* Add Expense Form Card */}
      <div className="studio-card p-5 space-y-4">
        <h3 className="font-extrabold text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-1.5 pb-2 border-b border-[#E5E7EB]">
          <Plus className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.addExpense}</span>
        </h3>

        {error && (
          <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs font-bold border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleAddExpense} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-[#202B3C] mb-1">
              {t.expenseCategory}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#202B3C]"
            >
              {expenseCategories.map((c, idx) => (
                <option key={idx} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#202B3C] mb-1">
              {t.expenseAmount} *
            </label>
            <input
              type="number"
              required
              step="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="150"
              className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-sm font-bold text-[#17243A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#202B3C] mb-1">
              {t.expenseDescription}
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. 5 spools of golden thread"
              className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-black shadow-xs transition-all disabled:opacity-50"
          >
            {submitting ? t.loading : `+ ${t.addExpense}`}
          </button>
        </form>
      </div>

      {/* Expenses History List */}
      <div className="studio-card p-5 space-y-3">
        <h3 className="font-extrabold text-xs text-[#17243A] uppercase tracking-wider pb-2 border-b border-[#E5E7EB]">
          Recent Expense Ledger Entries ({expenses.length})
        </h3>

        {loading ? (
          <p className="text-center py-6 text-xs text-[#788394]">{t.loading}</p>
        ) : expenses.length === 0 ? (
          <p className="text-center py-6 text-xs text-[#788394]">No expenses logged this month.</p>
        ) : (
          <div className="divide-y divide-[#E5E7EB]">
            {expenses.map((exp) => (
              <div key={exp.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#17243A] block">{exp.category}</span>
                  {exp.description && (
                    <span className="text-[11px] text-[#788394]">{exp.description}</span>
                  )}
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    {new Date(exp.expense_date).toLocaleDateString()}
                  </span>
                </div>
                <span className="text-sm font-black text-rose-600">
                  -₹{exp.amount}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
