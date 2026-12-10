export function PrivacyNotice() {
  return (
    <section id="privacy" className="scroll-mt-20 border-t border-border bg-background py-12">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <h2 className="text-2xl font-extrabold text-foreground">سياسة الخصوصية وقياس الإعلانات</h2>
        <div className="mt-5 space-y-4 text-sm leading-8 text-muted-foreground">
          <p>
            نستخدم TikTok Pixel حيث يُسمح بذلك لقياس أداء الإعلانات وتحسين الحملات. قد يتلقى TikTok بيانات تقنية مثل نوع المتصفح والجهاز وعنوان IP وعنوان الصفحة، إضافة إلى حدث عند الضغط على رابط اتصال أو واتساب. وقد تُستخدم هذه البيانات لإنشاء جماهير إعلانية إذا فُعّل ذلك.
          </p>
          <p>
            لا نرسل الاسم أو رقم الجوال أو الحي أو وصف المشكلة ضمن هذه الأحداث. الضغط على الزر لا يعني إتمام المكالمة أو إرسال رسالة واتساب.
          </p>
          <p>
            في المناطق التي تشترط الموافقة، يبقى البكسل والأحداث متوقفين. ويمكنك منع القياس في أي منطقة بتفعيل إشارة Global Privacy Control في متصفحك؛ يحترم الموقع هذه الإشارة حتى مع وجود اختيار سابق.
          </p>
        </div>
      </div>
    </section>
  );
}
