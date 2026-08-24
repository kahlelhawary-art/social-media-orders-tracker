# Social Media Orders Tracker 🛍️✨
**تطبيق إدارة طلبات المتاجر الاجتماعية (WhatsApp & Insta Orders Tracker)**

A modern, cinematic, and highly interactive dashboard designed for Social Media stores (WhatsApp & Instagram) to manage orders efficiently. It comes with a stunning UI featuring cinematic canvas effects and is coupled with a Node.js Telegram Bot for real-time notifications.

---

## 🌟 مميزات المشروع (Features)

*   **واجهة سينمائية تفاعلية (Cinematic UI):** 
    *   شاشة تسجيل دخول بخلفية سينمائية تستخدم تقنية 2D Canvas لمحاكاة الـ Additive Blending.
    *   تأثير تساقط الشهب المتوهجة وانفجارها اللطيف عند الاصطدام بالبطاقة (Meteor & Particle Effects).
    *   تأثير الدوران ثلاثي الأبعاد (3D Card Tilt) استجابةً لحركة الماوس.
    *   هالات ضوئية دافئة وتأثير Film Grain لمظهر فخم واحترافي.
*   **لوحة تحكم متكاملة (Dashboard):** إدارة الطلبات، تتبع حالة التوصيل، الإيرادات، والتحليلات.
*   **دعم اللغتين (Bilingual):** دعم كامل للغة العربية (RTL) والإنجليزية (LTR).
*   **الوضع الداكن والمضيء (Dark/Light Mode):** تبديل سلس بين الوضعين مع توافق كامل للألوان.
*   **بوت تليجرام مدمج (Telegram Bot):** لاستقبال الإشعارات وتحديثات الطلبات الفورية (مبني باستخدام `node-telegram-bot-api`).
*   **تصميم زجاجي (Glassmorphism):** واجهات عصرية وحديثة باستخدام Tailwind CSS.

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

### Frontend (الواجهة الأمامية)
*   **React 18** (Vite)
*   **Tailwind CSS v3** (Custom Animations & Theming)
*   **Lucide React** (Icons)
*   **Recharts** (Data Visualization)
*   **HTML5 Canvas API** (Custom Physics & Particles Engine)

### Backend / Bot (الخادم والبوت)
*   **Node.js**
*   **node-telegram-bot-api** (Telegram Integration)
*   **dotenv** (Environment Configuration)

---

## 🚀 كيفية التشغيل محلياً (How to Run Locally)

### 1. تشغيل واجهة لوحة التحكم (Frontend)
تأكد من تثبيت [Node.js](https://nodejs.org/)، ثم افتح موجه الأوامر (Terminal) واكتب:

```bash
# تثبيت الحزم
npm install

# تشغيل بيئة التطوير
npm run dev
```
افتح الرابط `http://localhost:5173` في متصفحك.

*بيانات تسجيل الدخول الافتراضية:*
- **Email:** `admin@store.com`
- **Password:** `123456`

### 2. تشغيل بوت التليجرام (Telegram Bot)
قم بإنشاء ملف `.env` داخل مجلد `server` وضع فيه التوكن الخاص بالبوت الخاص بك:
```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
PORT=3001
```
ثم قم بتشغيله:
```bash
# الانتقال لمجلد السيرفر (إن وُجد) أو تشغيل السكريبت من الجذر
node server/bot.js
```

---

## 📸 صور من المشروع (Screenshots)

*(يمكنك إضافة صور لوحة التحكم وشاشة تسجيل الدخول التفاعلية هنا عند رفع المشروع على GitHub)*

---

## 🤝 للمستقلين والعملاء (For Freelancers & Clients)
هذا المشروع مصمم ليكون **Template/SaaS Ready**. يعتمد حالياً على التخزين المحلي (Mock Data & Local Storage) كنموذج أولي (Prototype) لسهولة العرض. 
يمكن بسهولة ربطه لاحقاً بقواعد بيانات حقيقية مثل **Supabase** أو **Firebase** عند تسليمه لعميل نهائي.

---
**Made with ❤️ for elegant store management.**
