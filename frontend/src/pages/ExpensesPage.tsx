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
      setError(err.message || 'ಖರ್ಚು ದಾಖಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn max-w-2xl mx-auto">
      
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
          <Receipt className="w-6 h-6 text-[#7653C9]" />
          <span>{t.expensesTitle}</span>
        </h2>
        <p className="text-xs text-slate-500 font-semibold">{t.appTagline}</p>
      </div>

      {/* Monthly Expense Card */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#29213D] via-[#3B2C5C] to-[#7653C9] text-white rounded-3xl p-6 shadow-royal-lg border border-[#DDD0FF]/30 flex justify-between items-center">
        <div className="relative z-10">
          <span className="text-[11px] font-black text-amber-300 uppercase tracking-wider">
            {language === 'kn' ? 'ಈ ತಿಂಗಳ ಒಟ್ಟು ಖರ್ಚು' : language === 'hi' ? 'इस महीने का कुल खर्च' : "This Month's Total Expenses"}
          </span>
          <p className="text-3xl sm:text-4xl font-black text-white mt-1">₹{totalExpenseMonth.toLocaleString('en-IN')}</p>
        </div>
        <div className="relative z-10 p-3.5 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
          <Receipt className="w-8 h-8 text-amber-300" />
        </div>
      </div>

      {/* Add Expense Form Card */}
      <div className="royal-card p-5 shadow-royal space-y-4">
        <h3 className="font-black text-base text-[#29213D] flex items-center space-x-1.5">
          <Plus className="w-5 h-5 text-[#7653C9]" />
          <span>{t.addExpense}</span>
        </h3>

        {error && (
          <div className="p-3 bg-rose-50 text-rose-800 rounded-2xl text-xs font-bold border border-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={handleAddExpense} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-[#29213D] mb-1">
              {t.expenseCategory}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
            >
              {expenseCategories.map((c, idx) => (
                <option key={idx} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#29213D] mb-1">
              {t.expenseAmount} *
            </label>
            <input
              type="number"
              required
              step="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="150"
              className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-base font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#29213D] mb-1">
              {t.expenseDescription}
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Golden lace rolls, machine needle pack"
              className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-medium text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-2xl font-black text-xs sm:text-sm shadow-royal flex items-center justify-center space-x-1.5 transition-all active:scale-98"
          >
            <Check className="w-4 h-4 text-amber-300" />
            <span>{submitting ? t.loading : t.save}</span>
          </button>
        </form>
      </div>

      {/* Expenses History List */}
      <div className="space-y-3">
        <h3 className="font-black text-base text-[#29213D]">
          {language === 'kn' ? 'ಖರ್ಚುಗಳ ಇತಿಹಾಸ' : language === 'hi' ? 'खर्चों का विवरण' : 'Expense Log'} ({expenses.length})
        </h3>

        {expenses.length === 0 ? (
          <div className="royal-card p-6 text-center text-sm text-slate-400 font-medium">
            {language === 'kn' ? 'ಯಾವುದೇ ಖರ್ಚು ದಾಖಲಾಗಿಲ್ಲ' : 'No expenses recorded yet'}
          </div>
        ) : (
          <div className="space-y-2">
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className="royal-card p-3.5 flex justify-between items-center shadow-sm"
              >
                <div>
                  <p className="font-extrabold text-sm text-[#29213D]">{exp.category}</p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {new Date(exp.expense_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')}
                    {exp.description ? ` • ${exp.description}` : ''}
                  </p>
                </div>
                <span className="font-black text-base text-rose-600">-₹{exp.amount}</span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
