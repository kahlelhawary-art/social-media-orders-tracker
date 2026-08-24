const translations = {
  en: {
    // Login
    welcomeBack: 'Welcome Back',
    loginToContinue: 'Login to continue to your dashboard',
    invalidCredentials: 'Invalid email or password',
    forgotPassword: 'Forgot password?',
    loginButton: 'Login',
    secureConnection: 'Secure Encrypted Connection • V1.0',

    // Sidebar & Navigation
    dashboard: 'Dashboard',
    orders: 'Orders',
    customers: 'Customers',
    settings: 'Settings',
    logout: 'Logout',

    // Header
    appName: 'Orders Tracker',
    appSubtitle: 'WhatsApp & Instagram',
    newOrder: 'New Order',

    // Summary Cards
    totalRevenue: 'Total Revenue',
    activeOrders: 'Active Orders',
    completedOrders: 'Completed Orders',
    todayOrders: "Today's Orders",
    viewAllOrders: 'View All Orders',

    // Orders Section
    recentOrders: 'Recent Orders',
    totalOrdersCount: (n) => `${n} total order${n !== 1 ? 's' : ''}`,
    searchOrders: 'Search orders...',
    noOrders: 'No orders yet. Add your first order!',
    noResults: 'No orders match your search.',

    // Table Headers
    orderId: 'Order ID',
    customer: 'Customer',
    product: 'Product',
    price: 'Price',
    date: 'Date',
    source: 'Source',
    status: 'Status',
    actions: 'Actions',
    notes: 'Notes',

    // Statuses
    Pending: 'Pending',
    Processing: 'Processing',
    Delivered: 'Delivered',
    Cancelled: 'Cancelled',
    all: 'All',

    // Modal
    addNewOrder: 'Add New Order',
    editOrder: 'Edit Order',
    fillDetails: 'Fill in the order details below',
    updateDetails: 'Update the order details below',
    customerName: 'Customer Name',
    phoneNumber: 'Phone Number',
    productName: 'Product Name',
    priceCurrency: 'Price (SAR)',
    orderNotes: 'Notes (optional)',
    orderSource: 'Source',
    cancel: 'Cancel',
    addOrder: 'Add Order',
    updateOrder: 'Update Order',
    required: 'Required',
    invalidPrice: 'Enter a valid price',
    placeholderName: 'e.g. Sara Ahmed',
    placeholderPhone: 'e.g. +966 55 123 4567',
    placeholderProduct: 'e.g. Handmade Candle Set',
    placeholderNotes: 'Delivery notes, size, color...',

    // Confirm Dialog
    confirmDelete: 'Delete Order',
    confirmDeleteMsg: (id) => `Are you sure you want to delete order ${id}? This action cannot be undone.`,
    delete: 'Delete',

    // Toast Messages
    orderAdded: 'Order added successfully',
    orderUpdated: 'Order updated successfully',
    orderDeleted: 'Order deleted successfully',
    statusChanged: 'Status updated',
    csvExported: 'Orders exported to CSV',

    // Sidebar
    dashboard: 'Dashboard',
    orders: 'Orders',
    settings: 'Settings',

    // Settings / Actions
    exportCSV: 'Export CSV',
    darkMode: 'Dark Mode',
    language: 'Language',
    sortNewest: 'Newest First',
    sortOldest: 'Oldest First',

    // Pagination
    showing: 'Showing',
    of: 'of',
    prev: 'Previous',
    next: 'Next',

    // WhatsApp
    sendWhatsApp: 'Send WhatsApp',

    // Currency
    currency: 'SAR',
    currencySymbol: 'SAR',
    formatPrice: (v) => `${v.toLocaleString()} SAR`,
  },

  ar: {
    // Login
    welcomeBack: 'مرحباً بعودتك',
    loginToContinue: 'قم بتسجيل الدخول للمتابعة إلى لوحة التحكم',
    invalidCredentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    loginButton: 'تسجيل الدخول',
    secureConnection: 'اتصال مشفر وآمن • V1.0',

    // Sidebar & Navigation
    dashboard: 'لوحة التحكم',
    orders: 'الطلبات',
    customers: 'العملاء',
    settings: 'الإعدادات',
    logout: 'تسجيل الخروج',

    // Header
    appName: 'إدارة الطلبات',
    appSubtitle: 'واتساب و انستغرام',
    newOrder: 'طلب جديد',

    // Summary Cards
    totalRevenue: 'إجمالي الإيرادات',
    activeOrders: 'الطلبات النشطة',
    completedOrders: 'الطلبات المكتملة',
    todayOrders: 'طلبات اليوم',
    recentOrders: 'أحدث الطلبات',
    viewAllOrders: 'عرض جميع الطلبات',

    // Orders Section
    totalOrdersCount: (n) => `${n} طلب`,
    searchOrders: 'البحث في الطلبات...',
    noOrders: 'لا توجد طلبات بعد. أضف أول طلب!',
    noResults: 'لا توجد نتائج مطابقة للبحث.',

    // Table Headers
    orderId: 'رقم الطلب',
    customer: 'العميل',
    product: 'المنتج',
    price: 'السعر',
    date: 'التاريخ',
    source: 'المصدر',
    status: 'الحالة',
    actions: 'إجراءات',
    notes: 'ملاحظات',

    // Statuses
    Pending: 'قيد الانتظار',
    Processing: 'قيد المعالجة',
    Delivered: 'تم التسليم',
    Cancelled: 'ملغي',
    all: 'الكل',

    // Modal
    addNewOrder: 'إضافة طلب جديد',
    editOrder: 'تعديل الطلب',
    fillDetails: 'أدخل تفاصيل الطلب أدناه',
    updateDetails: 'عدّل تفاصيل الطلب أدناه',
    customerName: 'اسم العميل',
    phoneNumber: 'رقم الهاتف',
    productName: 'اسم المنتج',
    priceCurrency: 'السعر (ر.س)',
    orderNotes: 'ملاحظات (اختياري)',
    orderSource: 'المصدر',
    cancel: 'إلغاء',
    addOrder: 'إضافة الطلب',
    updateOrder: 'تحديث الطلب',
    required: 'مطلوب',
    invalidPrice: 'أدخل سعراً صحيحاً',
    placeholderName: 'مثال: سارة أحمد',
    placeholderPhone: 'مثال: 966551234567+',
    placeholderProduct: 'مثال: طقم شموع يدوية',
    placeholderNotes: 'ملاحظات التوصيل، المقاس، اللون...',

    // Confirm Dialog
    confirmDelete: 'حذف الطلب',
    confirmDeleteMsg: (id) => `هل أنت متأكد من حذف الطلب ${id}؟ لا يمكن التراجع عن هذا الإجراء.`,
    delete: 'حذف',

    // Toast Messages
    orderAdded: 'تمت إضافة الطلب بنجاح',
    orderUpdated: 'تم تحديث الطلب بنجاح',
    orderDeleted: 'تم حذف الطلب بنجاح',
    statusChanged: 'تم تحديث الحالة',
    csvExported: 'تم تصدير الطلبات كملف CSV',

    // Sidebar
    dashboard: 'لوحة التحكم',
    orders: 'الطلبات',
    settings: 'الإعدادات',

    // Settings / Actions
    exportCSV: 'تصدير CSV',
    darkMode: 'الوضع الداكن',
    language: 'اللغة',
    sortNewest: 'الأحدث أولاً',
    sortOldest: 'الأقدم أولاً',

    // Pagination
    showing: 'عرض',
    of: 'من',
    prev: 'السابق',
    next: 'التالي',

    // WhatsApp
    sendWhatsApp: 'إرسال واتساب',

    // Currency
    currency: 'ر.س',
    currencySymbol: 'ر.س',
    formatPrice: (v) => `${v.toLocaleString()} ر.س`,
  },
};

export function getTranslations(lang) {
  return translations[lang] || translations.en;
}

export default translations;
