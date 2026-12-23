export function PrivacyNotice() {
  return (
    <section id="privacy" className="scroll-mt-20 border-t border-border bg-background py-12">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <h2 className="text-2xl font-extrabold text-foreground">سياسة الخصوصية وقياس الإعلانات</h2>
        <div className="mt-5 space-y-4 text-sm leading-8 text-muted-foreground">
          <p>
            نستخدم TikTok Pixel وGoogle Tag Manager وGoogle Analytics 4 حيث يُسمح بذلك لقياس الزيارات والتفاعل والإعلانات وتحسين الحملات. وقد تتلقى TikTok وGoogle بيانات تقنية مثل نوع المتصفح والجهاز وعنوان IP وعنوان الصفحة، بحسب الأدوات المفعّلة. وقد تُستخدم بيانات أدوات الإعلانات لإنشاء جماهير إعلانية إذا فُعّل ذلك؛ لا نفعّل تخصيص الإعلانات أو إشارات Google في القياس المباشر عبر Google Analytics 4.
          </p>
          <p>
            تُرسل أحداث الضغط على روابط الاتصال وواتساب عبر TikTok Pixel وGoogle Tag Manager وGoogle Analytics 4. يشمل ذلك زر فتح رسالة الطلب عبر واتساب بعد استكمال النموذج. لا نرسل الاسم أو رقم الجوال أو الحي أو وصف المشكلة ضمن هذه الأحداث، والضغط على الزر لا يعني إتمام المكالمة أو إرسال رسالة واتساب.
          </p>
          <p>
            في المناطق التي تشترط الموافقة، تبقى أدوات القياس والأحداث متوقفة. ويمكنك منع القياس في أي منطقة بتفعيل إشارة Global Privacy Control في متصفحك؛ يحترم الموقع هذه الإشارة حتى مع وجود اختيار سابق.
          </p>
        </div>
      </div>
    </section>
  );
}
