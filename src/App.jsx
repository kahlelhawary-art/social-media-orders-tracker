import { useState, useCallback, useMemo, useEffect } from 'react';
import { Plus, Search, Download, ArrowUpDown, Sun, Moon, Globe, Package } from 'lucide-react';
import { MOCK_ORDERS, ITEMS_PER_PAGE } from './data';
import { getTranslations } from './i18n';
import useLocalStorage from './hooks/useLocalStorage';
import { exportOrdersCSV } from './utils/exportCSV';
import { openWhatsApp } from './utils/whatsapp';

import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import StatusFilter from './components/StatusFilter';
import OrdersTable from './components/OrdersTable';
import AddOrderModal from './components/AddOrderModal';
import ConfirmDialog from './components/ConfirmDialog';
import Pagination from './components/Pagination';
import ToastContainer from './components/Toast';
import Login from './components/Login';

export default function App() {
  /* ===== Persisted State ===== */
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage('ot_auth', false);
  const [orders, setOrders] = useLocalStorage('ot_orders', MOCK_ORDERS);
  const [lang, setLang] = useLocalStorage('ot_lang', 'en');
  const [isDark, setIsDark] = useLocalStorage('ot_dark', false);

  /* ===== UI State ===== */
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [toasts, setToasts] = useState([]);

  /* ===== Translations ===== */
  const t = useMemo(() => getTranslations(lang), [lang]);
  const isRTL = lang === 'ar';

  /* ===== Dark Mode ===== */
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  /* ===== RTL ===== */
  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  /* ===== Sync orders to API server (for Telegram bot) ===== */
  useEffect(() => {
    const syncToServer = async () => {
      try {
        await fetch('http://localhost:3001/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orders),
        });
      } catch {
        // Server not running — silently ignore
      }
    };
    syncToServer();
  }, [orders]);

  /* ===== Toast System ===== */
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /* ===== Order ID Generator ===== */
  const nextId = useCallback(() => {
    const nums = orders.map((o) => parseInt(o.id.replace('ORD-', ''), 10));
    const max = nums.length > 0 ? Math.max(...nums) : 0;
    return `ORD-${String(max + 1).padStart(3, '0')}`;
  }, [orders]);

  /* ===== CRUD Operations ===== */
  const handleAddOrder = useCallback((formData) => {
    const newOrder = {
      id: nextId(),
      customerName: formData.customerName,
      phone: formData.phone,
      product: formData.product,
      price: formData.price,
      date: new Date().toISOString().split('T')[0],
      status: formData.status,
      source: formData.source,
      notes: formData.notes,
    };
    setOrders((prev) => [newOrder, ...prev]);
    addToast(t.orderAdded, 'success');
    setCurrentPage(1);
  }, [nextId, setOrders, addToast, t]);

  const handleUpdateOrder = useCallback((id, formData) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, ...formData }
          : o
      )
    );
    setEditingOrder(null);
    addToast(t.orderUpdated, 'update');
  }, [setOrders, addToast, t]);

  const handleDeleteOrder = useCallback(() => {
    if (!deleteTarget) return;
    setOrders((prev) => prev.filter((o) => o.id !== deleteTarget.id));
    setDeleteTarget(null);
    addToast(t.orderDeleted, 'delete');
  }, [deleteTarget, setOrders, addToast, t]);

  const handleStatusChange = useCallback((orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    addToast(t.statusChanged, 'update');
  }, [setOrders, addToast, t]);

  const handleEdit = useCallback((order) => {
    setEditingOrder(order);
    setShowModal(true);
  }, []);

  const handleWhatsApp = useCallback((order) => {
    openWhatsApp(order, t);
  }, [t]);

  const handleExportCSV = useCallback(() => {
    exportOrdersCSV(orders, t);
    addToast(t.csvExported, 'success');
  }, [orders, t, addToast]);

  /* ===== Filtering, Sorting, Pagination ===== */
  const filteredOrders = useMemo(() => {
    let result = orders;

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter((o) => o.status === statusFilter);
    }

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((o) =>
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.phone.includes(q) ||
        o.product.toLowerCase().includes(q) ||
        (o.notes || '').toLowerCase().includes(q)
      );
    }

    // Sort
    result = [...result].sort((a, b) => {
      const da = new Date(a.date);
      const db = new Date(b.date);
      return sortOrder === 'newest' ? db - da : da - db;
    });

    return result;
  }, [orders, statusFilter, search, sortOrder]);

  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, search, sortOrder]);

  /* ===== Toggle Handlers ===== */
  const toggleDark = useCallback(() => setIsDark((p) => !p), [setIsDark]);
  const toggleLang = useCallback(() => setLang((p) => (p === 'en' ? 'ar' : 'en')), [setLang]);

  /* ===== Settings View ===== */
  const renderSettings = () => (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-xl font-bold text-slate-800 dark:text-white">{t.settings}</h2>
      <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-card divide-y divide-slate-100 dark:divide-slate-700/50">
        {/* Dark Mode */}
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            {isDark ? <Moon className="w-5 h-5 text-brand-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{t.darkMode}</span>
          </div>
          <button
            onClick={toggleDark}
            className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${
              isDark ? 'bg-brand-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-300 ${
                isDark ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
        {/* Language */}
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-brand-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{t.language}</span>
          </div>
          <button
            onClick={toggleLang}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-950/50 transition-colors"
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
        {/* Export */}
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Download className="w-5 h-5 text-brand-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{t.exportCSV}</span>
          </div>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-950/50 transition-colors"
          >
            {t.exportCSV}
          </button>
        </div>
      </div>
    </div>
  );

  /* ===== Dashboard View ===== */
  const renderDashboard = () => (
    <div className="space-y-6">
      <SummaryCards orders={orders} t={t} />

      <section>
        <div className="flex flex-col gap-4 mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">{t.recentOrders}</h2>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
                {t.totalOrdersCount(Math.min(5, orders.length))}
              </p>
            </div>
            <div>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
              >
                {t.viewAllOrders} &rarr;
              </button>
            </div>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-card text-center py-16 animate-fade-in">
            <p className="text-slate-400 dark:text-slate-500 text-sm">{t.noOrders}</p>
          </div>
        ) : (
          <OrdersTable
            orders={orders.slice(0, 5)} // Only top 5
            onStatusChange={handleStatusChange}
            onEdit={handleEdit}
            onDelete={(order) => setDeleteTarget(order)}
            onWhatsApp={handleWhatsApp}
            t={t}
          />
        )}
      </section>
    </div>
  );

  /* ===== Orders View (Full Table) ===== */
  const renderOrders = () => (
    <div className="space-y-6">
      <section>
        <div className="flex flex-col gap-4 mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">{t.orders}</h2>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
                {t.totalOrdersCount(orders.length)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:flex-none sm:w-56">
                <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.searchOrders}
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900/30 transition-all duration-200"
                />
              </div>
              <button
                onClick={() => setSortOrder((p) => (p === 'newest' ? 'oldest' : 'newest'))}
                title={sortOrder === 'newest' ? t.sortOldest : t.sortNewest}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 hover:text-brand-600 transition-all duration-200"
              >
                <ArrowUpDown className="w-4 h-4" />
              </button>
              <button
                onClick={handleExportCSV}
                title={t.exportCSV}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 hover:text-emerald-600 transition-all duration-200"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          <StatusFilter
            activeFilter={statusFilter}
            onFilterChange={setStatusFilter}
            orders={orders}
            t={t}
          />
        </div>

        {filteredOrders.length === 0 && search ? (
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl border text-center py-16 animate-fade-in">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-slate-400 text-sm">{t.noResults}</p>
          </div>
        ) : (
          <OrdersTable
            orders={paginatedOrders}
            onStatusChange={handleStatusChange}
            onEdit={handleEdit}
            onDelete={(order) => setDeleteTarget(order)}
            onWhatsApp={handleWhatsApp}
            t={t}
          />
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredOrders.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
          t={t}
        />
      </section>
    </div>
  );

  if (!isAuthenticated) {
    return <Login onLogin={setIsAuthenticated} t={t} isRTL={isRTL} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isDark={isDark}
        onToggleDark={toggleDark}
        lang={lang}
        onToggleLang={toggleLang}
        onLogout={() => setIsAuthenticated(false)}
        t={t}
      />

      {/* Main Area */}
      <div className="lg:ps-[220px] pb-20 lg:pb-0">
        {/* Top Header */}
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              {/* Mobile Brand */}
              <div className="flex items-center gap-3 lg:hidden">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-600 shadow-sm">
                  <Package className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <h1 className="text-sm font-bold text-slate-800 dark:text-white">
                  {t.appName}
                </h1>
              </div>

              {/* Desktop: Page Title */}
              <h2 className="hidden lg:block text-sm font-semibold text-slate-600 dark:text-slate-300">
                {activeTab === 'dashboard' || activeTab === 'orders' ? t.dashboard : t.settings}
              </h2>

            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="px-4 sm:px-6 lg:px-8 py-6">
          {activeTab === 'settings' ? renderSettings() : activeTab === 'orders' ? renderOrders() : renderDashboard()}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-100 dark:border-slate-800">
          <div className="px-4 sm:px-6 lg:px-8 py-5">
            <p className="text-center text-xs text-slate-400 dark:text-slate-600">
              © {new Date().getFullYear()} Orders Tracker Pro · Built for social media merchants
            </p>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <AddOrderModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingOrder(null);
        }}
        onAdd={handleAddOrder}
        editingOrder={editingOrder}
        onUpdate={handleUpdateOrder}
        t={t}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title={t.confirmDelete}
        message={deleteTarget ? t.confirmDeleteMsg(deleteTarget.id) : ''}
        confirmLabel={t.delete}
        onConfirm={handleDeleteOrder}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* Toasts */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
