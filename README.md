# NOVA ACADEMY

واجهة ويب عربية RTL لإدارة الأكاديمية باستخدام React + Vite + Supabase.

## التشغيل
1. ثبّت Node.js (الإصدار 20 أو أحدث).
2. فك ضغط المشروع وافتح مجلده في Terminal.
3. نفّذ:
   ```bash
   npm install
   ```
4. انسخ `.env.example` إلى ملف باسم `.env`، ثم أضف بيانات مشروع Supabase:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
   ```
5. شغّل:
   ```bash
   npm run dev
   ```

## البناء
```bash
npm run build
```

## المتطلبات المتوقعة في Supabase
التطبيق يعتمد على الجداول التي تم إعدادها في قاعدة البيانات: `profiles`, `students`, `subscriptions`, `payments`, `teachers`, `courses`, `books`, `book_sales`, `expenses`, `teacher_salaries`.

- جدول `profiles` يجب أن يحتوي سجلًا لكل مستخدم، بنفس `auth.users.id`، مع `full_name` و`role`.
- القيم المتوقعة للدور: `admin` للمدير و`assistant` للمساعد.
- الواجهة تخفي الأقسام المالية عن المساعد، لكن الحماية الحقيقية يجب أن تكون في سياسات RLS داخل Supabase.
- لا تضع `service_role` أو أي مفتاح سري داخل `.env` الخاص بالواجهة أو GitHub.
- نماذج الاشتراكات والمدفوعات تعرض حقول الربط كمعرّفات UUID حاليًا. يمكن تطويرها لاحقًا لقوائم اختيار بأسماء الطلاب والكورسات والمدرسين بعد اختبار الربط مع قاعدة البيانات الفعلية.

## ملاحظات
هذا إصدار تأسيسي قابل للتشغيل، وليس نسخة إنتاج نهائية. يجب اختبار سياسات RLS والقيود المالية وسجل التدقيق على قاعدة البيانات قبل استخدامه ببيانات حقيقية.
