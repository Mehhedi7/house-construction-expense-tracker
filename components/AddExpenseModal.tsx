'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PRESET_CATEGORIES, suggestCategoryFromName } from '../lib/categories';
import { Expense } from '../lib/supabaseClient';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (expenseData: {
    id?: string;
    name: string;
    amount: number;
    category: string;
    date: string;
    note: string;
  }) => Promise<void>;
  initialData?: Expense | null;
}

interface FieldErrors {
  name?: string;
  amount?: string;
  category?: string;
  date?: string;
}

export default function AddExpenseModal({
  isOpen,
  onClose,
  onSave,
  initialData,
}: AddExpenseModalProps) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(PRESET_CATEGORIES[0].name);
  const [isCategoryManual, setIsCategoryManual] = useState(false);
  const [isAutoSuggested, setIsAutoSuggested] = useState(false);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setName(initialData.name || initialData.note || '');
        setAmount(String(initialData.amount));
        setCategory(initialData.category || PRESET_CATEGORIES[0].name);
        setIsCategoryManual(true);
        setIsAutoSuggested(false);
        setDate(initialData.date ? initialData.date.split('T')[0] : new Date().toISOString().split('T')[0]);
        setNote(initialData.note || '');
      } else {
        setName('');
        setAmount('');
        setCategory(PRESET_CATEGORIES[0].name);
        setIsCategoryManual(false);
        setIsAutoSuggested(false);
        setDate(new Date().toISOString().split('T')[0]);
        setNote('');
      }
      setErrorMsg('');
      setFieldErrors({});

      // Auto-focus Name input on modal open
      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleNameChange = (val: string) => {
    setName(val);
    if (fieldErrors.name) {
      setFieldErrors((prev) => ({ ...prev, name: undefined }));
    }
    if (!isCategoryManual) {
      const suggested = suggestCategoryFromName(val);
      if (suggested) {
        setCategory(suggested);
        setIsAutoSuggested(true);
      } else {
        setIsAutoSuggested(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const errors: FieldErrors = {};
    const trimmedName = name.trim();
    const parsedAmount = parseFloat(amount);

    if (!trimmedName) {
      errors.name = 'খরচের নাম লেখা আবশ্যক।';
    }

    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      errors.amount = '০ এর চেয়ে বেশি সঠিক পরিমাণ লিখুন।';
    }

    if (!category) {
      errors.category = 'একটি খাত নির্বাচন করুন।';
    }

    if (!date) {
      errors.date = 'সঠিক তারিখ নির্বাচন করুন।';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSaving(true);
    try {
      await onSave({
        id: initialData?.id,
        name: trimmedName,
        amount: parsedAmount,
        category,
        date,
        note: note.trim(),
      });
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'খরচটি সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl p-6 sm:p-8 animate-slide-up sm:animate-scale-up max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile bottom sheet drag handle indicator */}
        <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-4 sm:hidden" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-[#212121]">
              {initialData ? 'খরচ সম্পাদনা করুন' : 'নতুন খরচ যোগ করুন'}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {initialData ? 'খরচের তথ্য পরিবর্তন করুন' : 'নির্মাণ কাজের নতুন খরচ লিখুন'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition cursor-pointer"
            aria-label="বন্ধ করুন"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Error notification */}
        {errorMsg && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
            <span>⚠️</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {/* 1. Name Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              খরচের নাম <span className="text-red-500">*</span>
            </label>
            <input
              ref={nameInputRef}
              autoFocus
              type="text"
              placeholder="যেমন: খাম্বা, মোটর, সিমেন্ট"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              className={`w-full px-4 py-3 text-base font-medium rounded-xl border text-[#212121] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#166534] focus:border-transparent transition ${
                fieldErrors.name ? 'border-red-400 bg-red-50/30' : 'border-gray-200'
              }`}
            />
            {fieldErrors.name && (
              <p className="text-xs font-medium text-red-600 mt-1.5">{fieldErrors.name}</p>
            )}
          </div>

          {/* 2. Amount Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              পরিমাণ (৳ টাকা) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-xl font-bold text-[#166534]">
                ৳
              </div>
              <input
                type="number"
                step="any"
                min="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (fieldErrors.amount) {
                    setFieldErrors((prev) => ({ ...prev, amount: undefined }));
                  }
                }}
                className={`w-full pl-10 pr-4 py-3 text-lg font-semibold rounded-xl border text-[#212121] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#166534] focus:border-transparent transition ${
                  fieldErrors.amount ? 'border-red-400 bg-red-50/30' : 'border-gray-200'
                }`}
              />
            </div>
            {fieldErrors.amount && (
              <p className="text-xs font-medium text-red-600 mt-1.5">{fieldErrors.amount}</p>
            )}
          </div>

          {/* 3. Category Dropdown */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-gray-700">
                খাত (ক্যাটাগরি) <span className="text-red-500">*</span>
              </label>
              {isAutoSuggested && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-[#166534] border border-emerald-100">
                  স্বয়ংক্রিয়ভাবে নির্বাচিত
                </span>
              )}
            </div>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setIsCategoryManual(true);
                  setIsAutoSuggested(false);
                  if (fieldErrors.category) {
                    setFieldErrors((prev) => ({ ...prev, category: undefined }));
                  }
                }}
                className={`w-full px-4 py-3 rounded-xl border bg-white text-[#212121] text-base focus:outline-none focus:ring-2 focus:ring-[#166534] focus:border-transparent transition appearance-none cursor-pointer ${
                  fieldErrors.category ? 'border-red-400 bg-red-50/30' : 'border-gray-200'
                }`}
              >
                {PRESET_CATEGORIES.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.labelBn}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            {fieldErrors.category && (
              <p className="text-xs font-medium text-red-600 mt-1.5">{fieldErrors.category}</p>
            )}
          </div>

          {/* 4. Date Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              তারিখ <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (fieldErrors.date) {
                  setFieldErrors((prev) => ({ ...prev, date: undefined }));
                }
              }}
              className={`w-full px-4 py-3 rounded-xl border text-[#212121] text-base focus:outline-none focus:ring-2 focus:ring-[#166534] focus:border-transparent transition ${
                fieldErrors.date ? 'border-red-400 bg-red-50/30' : 'border-gray-200'
              }`}
            />
            {fieldErrors.date && (
              <p className="text-xs font-medium text-red-600 mt-1.5">{fieldErrors.date}</p>
            )}
          </div>

          {/* 5. Optional Note Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              নোট (ঐচ্ছিক)
            </label>
            <textarea
              rows={2}
              placeholder="অতিরিক্ত বিবরণ (ঐচ্ছিক)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[#212121] text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#166534] focus:border-transparent transition"
            />
          </div>

          {/* Action Buttons: Save and Cancel */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-5 py-3 rounded-xl font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 active:scale-98 transition cursor-pointer"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-[#166534] hover:bg-[#14532d] shadow-sm active:scale-98 transition disabled:opacity-60 flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>সংরক্ষণ হচ্ছে...</span>
                </>
              ) : (
                <span>সংরক্ষণ করুন</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
