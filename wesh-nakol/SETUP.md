# دليل نشر تطبيق وش ناكل؟ 🍔

---

## الخطوة ١ — إنشاء حساب GitHub

1. اذهب إلى https://github.com واضغط **Sign up**
2. أنشئ حسابك (بريد إلكتروني + كلمة مرور)
3. أنشئ repository جديد:
   - اضغط **New repository**
   - اسمه: `wesh-nakol`
   - اتركه **Public**
   - اضغط **Create repository**
4. ارفع ملفات المشروع:
   - اضغط **uploading an existing file**
   - اسحب كل ملفات المجلد وارفعها
   - اضغط **Commit changes**

---

## الخطوة ٢ — إعداد Google Sheets

### ٢أ. إنشاء الجدول
1. اذهب إلى https://sheets.new
2. سمّه: `وش ناكل - نتائج الاستبانة`
3. في **الصف الأول** اكتب هذه العناوين (كل خانة في عمود):
   ```
   الوقت | التكرار | السلوك | الحماس | الدفع | الميزة
   ```
4. انسخ **Sheet ID** من الرابط:
   ```
   https://docs.google.com/spreadsheets/d/[هذا هو الـ ID]/edit
   ```

### ٢ب. إنشاء Service Account (مفتاح API)
1. اذهب إلى https://console.cloud.google.com
2. أنشئ مشروع جديد (اسمه مثلاً: wesh-nakol)
3. من القائمة: **APIs & Services → Enable APIs**
   - ابحث عن **Google Sheets API** وفعّله
4. من القائمة: **APIs & Services → Credentials**
   - اضغط **Create Credentials → Service Account**
   - اسمه: `wesh-nakol-sheets`
   - اضغط **Done**
5. اضغط على الـ Service Account → تبويب **Keys**
   - اضغط **Add Key → Create new key → JSON**
   - سيتنزل ملف JSON — احتفظ به

### ٢ج. شارك الجدول مع الـ Service Account
1. افتح الجدول
2. اضغط **Share** (مشاركة)
3. أضف بريد الـ Service Account (موجود في ملف JSON: `client_email`)
4. أعطه صلاحية **Editor**

---

## الخطوة ٣ — النشر على Vercel

1. اذهب إلى https://vercel.com وسجّل دخول بحساب GitHub
2. اضغط **Add New → Project**
3. اختر repository `wesh-nakol`
4. قبل الضغط على Deploy، اضغط **Environment Variables** وأضف:

   | المتغير | القيمة |
   |---------|--------|
   | `GOOGLE_CLIENT_EMAIL` | قيمة `client_email` من ملف JSON |
   | `GOOGLE_PRIVATE_KEY` | قيمة `private_key` من ملف JSON (بالكامل مع -----BEGIN-----) |
   | `GOOGLE_SHEET_ID` | الـ ID اللي نسخته من رابط الجدول |
   | `DASHBOARD_PASSWORD` | كلمة مرور من اختيارك |

5. اضغط **Deploy** — بعد دقيقة يعطيك رابط!

---

## الخطوة ٤ — تجربة التطبيق

- **الاستبانة:** `https://wesh-nakol.vercel.app`
- **لوحة النتائج:** `https://wesh-nakol.vercel.app/dashboard`

---

## ملاحظات

- الرابط يشتغل مباشرة في متصفح الجوال — ما يحتاج تثبيت
- كل إجابة تظهر في Google Sheets فوراً
- لوحة النتائج محمية بكلمة المرور اللي اخترتها
- يمكن تغيير اسم الدومين لاحقاً من إعدادات Vercel

