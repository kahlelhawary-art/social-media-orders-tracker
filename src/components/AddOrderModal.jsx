import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { STATUS_OPTIONS, SOURCE_OPTIONS } from '../data';

const EMPTY_FORM = {
  customerName: '',
  phone: '',
  product: '',
  price: '',
  status: 'Pending',
  source: 'WhatsApp',
  notes: '',
};

export default function AddOrderModal({ isOpen, onClose, onAdd, editingOrder, onUpdate, t }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const isEdit = !!editingOrder;

  useEffect(() => {
    if (isOpen) {
      if (editingOrder) {
        setForm({
          customerName: editingOrder.customerName,
          phone: editingOrder.phone,
          product: editingOrder.product,
          price: String(editingOrder.price),
          status: editingOrder.status,
          source: editingOrder.source || 'WhatsApp',
          notes: editingOrder.notes || '',
        });
      } else {
        setForm(EMPTY_FORM);
      }
      setErrors({});
      setTimeout(() => nameRef.current?.focus(), 150);
    }
  }, [isOpen, editingOrder]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.customerName.trim()) errs.customerName = t.required;
    if (!form.phone.trim()) errs.phone = t.required;
    if (!form.product.trim()) errs.product = t.required;
    if (!form.price || Number(form.price) <= 0) errs.price = t.invalidPrice;
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const data = { ...form, price: Number(form.price) };
    if (isEdit) {
      onUpdate(editingOrder.id, data);
    } else {
      onAdd(data);
    }
    onClose();
  };

  const inputClass = (field) =>
    `w-full rounded-xl border ${
      errors[field]
        ? 'border-red-300 dark:border-red-700 ring-2 ring-red-100 dark:ring-red-900/30'
        : 'border-slate-200 dark:border-slate-600'
    } bg-slate-50/50 dark:bg-slate-700/50 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500
     focus:outline-none focus:border-brand-400 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900/30
     transition-all duration-200`;

  const selectClass =
    'w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-700/50 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-brand-400 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900/30 transition-all duration-200 appearance-none cursor-pointer';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-custom bg-slate-900/40"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-modal w-full max-w-lg animate-scale-in max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800 rounded-t-2xl z-10">
          <div>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              {isEdit ? t.editOrder : t.addNewOrder}
            </h2>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
              {isEdit ? t.updateDetails : t.fillDetails}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Customer Name */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.customerName}
            </label>
            <input
              ref={nameRef}
              type="text"
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              placeholder={t.placeholderName}
              className={inputClass('customerName')}
            />
            {errors.customerName && (
              <p className="text-xs text-red-500 mt-1">{errors.customerName}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.phoneNumber}
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder={t.placeholderPhone}
              className={inputClass('phone')}
              dir="ltr"
            />
            {errors.phone && (
              <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Product */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.productName}
            </label>
            <input
              type="text"
              name="product"
              value={form.product}
              onChange={handleChange}
              placeholder={t.placeholderProduct}
              className={inputClass('product')}
            />
            {errors.product && (
              <p className="text-xs text-red-500 mt-1">{errors.product}</p>
            )}
          </div>

          {/* Price & Status & Source Row */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                {t.priceCurrency}
              </label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="0.01"
                dir="ltr"
                className={inputClass('price')}
              />
              {errors.price && (
                <p className="text-xs text-red-500 mt-1">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                {t.status}
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={selectClass}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {t[s]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                {t.orderSource}
              </label>
              <select
                name="source"
                value={form.source}
                onChange={handleChange}
                className={selectClass}
              >
                {SOURCE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.orderNotes}
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder={t.placeholderNotes}
              rows={2}
              className={`${inputClass('notes')} resize-none`}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold text-white bg-brand-600 rounded-xl hover:bg-brand-700 active:bg-brand-800 shadow-sm hover:shadow transition-all duration-200"
            >
              {isEdit ? t.updateOrder : t.addOrder}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
