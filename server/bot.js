import dotenv from 'dotenv';
dotenv.config({ path: './server/.env' });
import express from 'express';
import cors from 'cors';
import TelegramBot from 'node-telegram-bot-api';
import { getOrders, saveOrders, findOrder, findOrdersByPhone } from './orders-store.js';

const PORT = process.env.API_PORT || 3001;
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;

console.log('DEBUG: Token read from env starts with:', TOKEN ? TOKEN.substring(0, 15) + '...' : 'undefined');
console.log('DEBUG: Token length:', TOKEN ? TOKEN.length : 0);

// ============================================
// 1. Express API Server (for dashboard sync)
// ============================================
const app = express();
app.use(cors());
app.use(express.json());

// GET /api/orders — return all orders
app.get('/api/orders', (req, res) => {
  res.json(getOrders());
});

// POST /api/orders — save all orders (full sync from dashboard)
app.post('/api/orders', (req, res) => {
  const orders = req.body;
  if (!Array.isArray(orders)) {
    return res.status(400).json({ error: 'Expected an array of orders' });
  }
  saveOrders(orders);
  res.json({ success: true, count: orders.length });
});

app.listen(PORT, () => {
  console.log(`\n🌐 API Server running on http://localhost:${PORT}`);
  console.log(`   └─ GET  /api/orders`);
  console.log(`   └─ POST /api/orders\n`);
});

// ============================================
// 2. Telegram Bot
// ============================================
if (!TOKEN || TOKEN === 'YOUR_BOT_TOKEN_HERE') {
  console.log('⚠️  Telegram Bot Token not configured.');
  console.log('   To enable the bot:');
  console.log('   1. Create a bot via @BotFather on Telegram');
  console.log('   2. Copy the token');
  console.log('   3. Paste it in server/.env as TELEGRAM_BOT_TOKEN=...');
  console.log('   4. Restart the server\n');
  console.log('✅ API Server is still running (dashboard sync works without the bot)\n');
} else {
  startBot(TOKEN);
}

// ============================================
// Bot Logic
// ============================================
function startBot(token) {
  const bot = new TelegramBot(token, { polling: true });

  // Per-user language preference (chatId -> 'ar' | 'en')
  const userLang = {};

  console.log('🤖 Telegram Bot is running!\n');

  // ---- /start ----
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const lang = getLang(chatId, userLang);
    const text = lang === 'ar'
      ? `مرحباً بك! 👋\n\nأنا بوت تتبع الطلبات. يمكنك:\n\n📦 أرسل رقم الطلب مثل: ORD-001\n📱 أرسل رقم هاتفك للبحث عن طلباتك\n🌐 أرسل /lang لتغيير اللغة\n❓ أرسل /help للمساعدة`
      : `Welcome! 👋\n\nI'm your Order Tracking Bot. You can:\n\n📦 Send an order ID like: ORD-001\n📱 Send your phone number to find your orders\n🌐 Send /lang to change language\n❓ Send /help for assistance`;

    bot.sendMessage(chatId, text);
  });

  // ---- /help ----
  bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;
    const lang = getLang(chatId, userLang);
    const text = lang === 'ar'
      ? `📖 الأوامر المتاحة:\n\n📦 ORD-001 — تتبع طلب برقمه\n📱 +966... — البحث بالهاتف\n🔄 /track ORD-001 — تتبع طلب\n🌐 /lang — تبديل اللغة\n📊 /stats — إحصائيات سريعة`
      : `📖 Available Commands:\n\n📦 ORD-001 — Track order by ID\n📱 +966... — Search by phone\n🔄 /track ORD-001 — Track an order\n🌐 /lang — Switch language\n📊 /stats — Quick stats`;

    bot.sendMessage(chatId, text);
  });

  // ---- /lang ----
  bot.onText(/\/lang/, (msg) => {
    const chatId = msg.chat.id;
    const current = getLang(chatId, userLang);
    const newLang = current === 'ar' ? 'en' : 'ar';
    userLang[chatId] = newLang;

    const text = newLang === 'ar'
      ? '✅ تم تغيير اللغة إلى العربية 🇸🇦'
      : '✅ Language changed to English 🇬🇧';

    bot.sendMessage(chatId, text);
  });

  // ---- /stats ----
  bot.onText(/\/stats/, (msg) => {
    const chatId = msg.chat.id;
    const lang = getLang(chatId, userLang);
    const orders = getOrders();

    const total = orders.length;
    const pending = orders.filter((o) => o.status === 'Pending').length;
    const processing = orders.filter((o) => o.status === 'Processing').length;
    const delivered = orders.filter((o) => o.status === 'Delivered').length;
    const cancelled = orders.filter((o) => o.status === 'Cancelled').length;
    const revenue = orders.reduce((s, o) => s + o.price, 0);

    const text = lang === 'ar'
      ? `📊 إحصائيات سريعة\n━━━━━━━━━━━━━━━━\n📦 إجمالي الطلبات: ${total}\n⏳ قيد الانتظار: ${pending}\n🔄 قيد المعالجة: ${processing}\n✅ تم التسليم: ${delivered}\n❌ ملغي: ${cancelled}\n💰 الإيرادات: ${revenue.toLocaleString()} ر.س`
      : `📊 Quick Stats\n━━━━━━━━━━━━━━━━\n📦 Total Orders: ${total}\n⏳ Pending: ${pending}\n🔄 Processing: ${processing}\n✅ Delivered: ${delivered}\n❌ Cancelled: ${cancelled}\n💰 Revenue: ${revenue.toLocaleString()} SAR`;

    bot.sendMessage(chatId, text);
  });

  // ---- /track ORD-xxx ----
  bot.onText(/\/track\s+(.+)/, (msg, match) => {
    const chatId = msg.chat.id;
    const orderId = match[1].trim();
    sendOrderDetails(bot, chatId, orderId, userLang);
  });

  // ---- Direct message handler ----
  bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = (msg.text || '').trim();

    // Skip commands (handled above)
    if (text.startsWith('/')) return;

    // Check if it looks like an order ID (ORD-xxx)
    if (/^ORD-\d+$/i.test(text)) {
      sendOrderDetails(bot, chatId, text, userLang);
      return;
    }

    // Check if it looks like a phone number
    if (/^\+?\d[\d\s\-()]{6,}$/.test(text)) {
      sendOrdersByPhone(bot, chatId, text, userLang);
      return;
    }

    // Unknown input
    const lang = getLang(chatId, userLang);
    const reply = lang === 'ar'
      ? `❓ لم أفهم رسالتك.\n\nأرسل رقم الطلب مثل: ORD-001\nأو رقم الهاتف مثل: +966551234567\nأو أرسل /help للمساعدة`
      : `❓ I didn't understand your message.\n\nSend an order ID like: ORD-001\nOr a phone number like: +966551234567\nOr send /help for assistance`;

    bot.sendMessage(chatId, reply);
  });

  // ---- Polling error handler ----
  bot.on('polling_error', (error) => {
    console.error('Bot polling error:', error.code, error.message);
  });
}

// ============================================
// Helper Functions
// ============================================

function getLang(chatId, userLang) {
  return userLang[chatId] || 'ar'; // Default Arabic
}

function sendOrderDetails(bot, chatId, orderId, userLang) {
  const lang = getLang(chatId, userLang);
  const order = findOrder(orderId);

  if (!order) {
    const text = lang === 'ar'
      ? `❌ لم يتم العثور على الطلب: ${orderId}\n\nتأكد من رقم الطلب وحاول مرة أخرى.`
      : `❌ Order not found: ${orderId}\n\nPlease check the order ID and try again.`;
    bot.sendMessage(chatId, text);
    return;
  }

  const statusEmoji = {
    Pending: '⏳',
    Processing: '🔄',
    Delivered: '✅',
    Cancelled: '❌',
  };

  const statusText = {
    ar: { Pending: 'قيد الانتظار', Processing: 'قيد المعالجة', Delivered: 'تم التسليم', Cancelled: 'ملغي' },
    en: { Pending: 'Pending', Processing: 'Processing', Delivered: 'Delivered', Cancelled: 'Cancelled' },
  };

  const emoji = statusEmoji[order.status] || '📋';
  const status = statusText[lang]?.[order.status] || order.status;
  const price = lang === 'ar'
    ? `${order.price.toLocaleString()} ر.س`
    : `${order.price.toLocaleString()} SAR`;

  const lines = lang === 'ar'
    ? [
        `📦 تفاصيل الطلب #${order.id}`,
        `━━━━━━━━━━━━━━━━━━`,
        `👤 العميل: ${order.customerName}`,
        `🛍️ المنتج: ${order.product}`,
        `💰 السعر: ${price}`,
        `${emoji} الحالة: ${status}`,
        `📅 التاريخ: ${order.date}`,
        order.source ? `📱 المصدر: ${order.source}` : '',
        order.notes ? `📝 ملاحظات: ${order.notes}` : '',
      ]
    : [
        `📦 Order Details #${order.id}`,
        `━━━━━━━━━━━━━━━━━━`,
        `👤 Customer: ${order.customerName}`,
        `🛍️ Product: ${order.product}`,
        `💰 Price: ${price}`,
        `${emoji} Status: ${status}`,
        `📅 Date: ${order.date}`,
        order.source ? `📱 Source: ${order.source}` : '',
        order.notes ? `📝 Notes: ${order.notes}` : '',
      ];

  bot.sendMessage(chatId, lines.filter(Boolean).join('\n'));
}

function sendOrdersByPhone(bot, chatId, phone, userLang) {
  const lang = getLang(chatId, userLang);
  const orders = findOrdersByPhone(phone);

  if (orders.length === 0) {
    const text = lang === 'ar'
      ? `❌ لم يتم العثور على طلبات لهذا الرقم: ${phone}`
      : `❌ No orders found for this number: ${phone}`;
    bot.sendMessage(chatId, text);
    return;
  }

  const statusEmoji = {
    Pending: '⏳',
    Processing: '🔄',
    Delivered: '✅',
    Cancelled: '❌',
  };

  const header = lang === 'ar'
    ? `📱 طلبات الرقم: ${phone}\n━━━━━━━━━━━━━━━━━━\nعدد الطلبات: ${orders.length}\n`
    : `📱 Orders for: ${phone}\n━━━━━━━━━━━━━━━━━━\nTotal: ${orders.length}\n`;

  const list = orders.map((o) => {
    const emoji = statusEmoji[o.status] || '📋';
    const price = lang === 'ar'
      ? `${o.price.toLocaleString()} ر.س`
      : `${o.price.toLocaleString()} SAR`;
    return `${emoji} ${o.id} | ${o.product} | ${price}`;
  }).join('\n');

  const footer = lang === 'ar'
    ? `\n\nأرسل رقم الطلب لمعرفة التفاصيل الكاملة.`
    : `\n\nSend an order ID for full details.`;

  bot.sendMessage(chatId, header + list + footer);
}
