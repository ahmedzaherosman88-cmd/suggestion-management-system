# بوابة الاقتراحات والتحسين المستمر

تطبيق React + Tailwind CSS لتمكين الموظفين من تقديم اقتراحاتهم ومتابعة حالتها، وتمكين المسؤولين من مراجعتها وإدارة سير العمل. الواجهة عربية افتراضياً وتدعم اتجاه RTL، كما يتوفر تبديل إلى الإنجليزية. يستخدم Firebase Authentication وCloud Firestore وFirebase Storage.

## التشغيل محلياً

1. ثبّت Node.js (الإصدار 18 أو أحدث) وأنشئ مشروع Firebase.
2. فعّل **Email/Password** في Firebase Authentication وأنشئ Firestore وStorage.
3. انسخ `.env.example` إلى `.env.local` وأدخل بيانات تطبيق Firebase من إعدادات المشروع.
4. ثبّت الحزم وشغّل التطبيق:

```bash
npm install
npm run dev
```

لإنشاء نسخة الإنتاج: `npm run build` ثم `npm run preview`.

## إعداد المستخدمين والأدوار

أنشئ حسابات الموظفين من Firebase Authentication، ثم أنشئ مستنداً في مجموعة `users` بمعرّف UID نفسه. مثال ملف الموظف:

```json
{
  "displayName": "أحمد زاهر",
  "department": "المالية",
  "role": "employee"
}
```

لمنح صلاحية الإدارة، عيّن `role` إلى `admin` في مستند المستخدم عبر Firebase Console أو بيئة إدارية موثوقة. لا تمنح المستخدمين صلاحية تعديل دورهم؛ قواعد Firestore تمنع المستخدم من تحديث ملفه بنفسه.

## هيكل المشروع

```text
.
├── .env.example
├── database.rules.json
├── firestore.rules
├── storage.rules
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src
    ├── App.jsx
    ├── data.js
    ├── firebase.js
    ├── index.css
    ├── main.jsx
    ├── sampleData.js
    └── components
        ├── AdminDashboard.jsx
        ├── Dashboard.jsx
        ├── LoginPage.jsx
        ├── Portal.jsx
        ├── StatusBadge.jsx
        ├── SuggestionForm.jsx
        └── SuggestionList.jsx
```

## الميزات

- تسجيل دخول البريد وكلمة المرور عبر Firebase Authentication.
- إرسال الاقتراحات حسب الفئة والإدارة، ورفع ملف واحد (PDF أو Word أو JPG أو PNG، حتى 10 MB) إلى Firebase Storage.
- متابعة الاقتراحات وسير العمل: جديد ← قيد المراجعة ← معتمد ← قيد التنفيذ ← مغلق. يستطيع المسؤول أيضاً اختيار «مرفوض» كقرار نهائي.
- لوحة مؤشرات الإدارة: إجمالي الاقتراحات، المعتمد، المرفوض، الاقتراحات حسب الإدارة، الاتجاه الشهري، وأبرز المساهمين.
- عرض الموظف لاقتراحاته فقط، وواجهة عربية RTL متجاوبة مع الجوال.
- بيانات توضيحية قابلة للاستخدام كمرجع في `src/sampleData.js`؛ لا تُضاف تلقائياً إلى قاعدة بيانات Firebase.

## النشر والأمان

انشر قواعد `firestore.rules` و`storage.rules` إلى Firebase قبل إتاحة التطبيق. يجب إنشاء دور المسؤول من بيئة موثوقة، ومراجعة القواعد والفهارس المطلوبة في مشروعك. تتطلب استعلامات القائمة فهرساً مركباً في Firestore لمجموعة `suggestions` على `authorId` تصاعدياً و`createdAt` تنازلياً (يعرض Firebase رابط إنشاء الفهرس عند الحاجة). متغيرات `VITE_*` متاحة في حزمة المتصفح؛ لا تضع مفاتيح خاصة أو أسرار الخادم فيها. يُنصح بإضافة App Check، وسياسة احتفاظ بالمرفقات، ومراقبة أخطاء، ونسخ احتياطي قبل الإنتاج.
