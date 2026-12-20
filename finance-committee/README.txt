موقع اللجنة المالية النيابية — خطوات التشغيل
==========================================

الملفات:
  index.html           الموقع العام
  admin.html           لوحة التحكم (تسجيل دخول)
  defaults.js          البيانات الافتراضية
  firebase-config.js   إعدادات Firebase (تملأها أنت)
  firestore.rules      قواعد الحماية

١) أنشئ مشروع Firebase جديد (أو استخدم مشروع موجود)
   - Build ← Firestore Database ← Create database
   - Build ← Authentication ← Sign-in method ← فعّل Email/Password
   - Authentication ← Users ← Add user ← إيميلك وكلمة مرور

٢) Project settings ← Your apps ← أضف Web app ← انسخ الإعدادات
   والصقها بملف firebase-config.js

٣) افتح firestore.rules وبدّل YOUR_EMAIL@gmail.com بإيميلك
   ثم انسخ محتواه كله إلى Firestore ← Rules ← Publish

٤) ارفع الملفات (GitHub Pages أو firebase deploy)
   ملاحظة: الموقع ما يتصل بقاعدة البيانات إذا فتحته كملف مباشرة من الجهاز،
   لازم يكون مرفوع على رابط.

٥) افتح admin.html ← سجّل دخول ← اضغط «رفع البيانات الافتراضية»
   وبعدها كل شي تعدّله من اللوحة.

الصور: تُصغّر وتُحفظ داخل قاعدة البيانات نفسها (ما تحتاج Firebase Storage).
الملفات الكبيرة (PDF): ارفعها على Google Drive والصق رابطها.
