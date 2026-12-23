# خزان نظيف وعازل

أنشأ صفحة هبوط عن خدمك كشف تسربات، تنظيف وعزل خزان المياه، عزل الأسطح والمسابح

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://nagom-azl.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3a48676b-a542-4349-be14-3cb2fa5b9aae).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## النشر على GitHub Pages

- اسم المستودع المطلوب: `nagom-azl`، وفرع النشر: `main`.
- من إعدادات المستودع افتح **Settings → Pages → Build and deployment** واختر **GitHub Actions** كمصدر للنشر.
- ينفذ `.github/workflows/deploy.yml` البناء والنشر تلقائيًا مع كل دفع إلى `main`، ويمكن تشغيله يدويًا من تبويب **Actions**.
- يفعّل البناء `GITHUB_PAGES=true` لتوليد صفحة HTML ثابتة في `dist/client` مع مسار `/nagom-azl/`. العنوان الناتج: `https://<اسم-حسابك>.github.io/nagom-azl/`.
- يستخدم الموقع TanStack Router وليس React Router؛ مساره الأساسي يتبع إعداد Vite، وروابط الأقسام تبقى روابط `#` داخل الصفحة الواحدة، فلا يحتاج `HashRouter`.
- يبقى نشر Lovable ومعاينته على المسار `/` دون تغيير. GitHub Pages يستضيف الصفحة الثابتة فقط، ولا يشغّل وظائف الخادم.
- لتفعيل Google Analytics 4 على GitHub Pages، أضف رقم القياس إلى **Settings → Secrets and variables → Actions** باسم `GOOGLE_ANALYTICS_MEASUREMENT_ID`؛ إعداد Lovable المحفوظ لا ينتقل تلقائيًا إلى GitHub. يضمّن البناء رقم وجهة القياس العام فقط في الصفحة الثابتة.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
