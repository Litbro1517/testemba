import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const PrivacyPage = () => {
  return (
    <div className="min-h-screen" dir="rtl">
      <Header />
      <main className="pt-20">
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              سياسة الخصوصية
            </h1>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom max-w-4xl">
            <div className="prose prose-lg max-w-none text-foreground">
              <h2 className="font-heading text-2xl font-bold mb-4">مقدمة</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                نحن في Coin Carrière نلتزم بحماية خصوصية زوارنا ومستخدمي خدماتنا. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية المعلومات الشخصية.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">جمع المعلومات</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                نجمع المعلومات التي تقدمها لنا طوعًا عند التسجيل في خدماتنا، بما في ذلك الاسم والبريد الإلكتروني ورقم الهاتف ومعلومات الوكالة.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">استخدام المعلومات</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                نستخدم المعلومات التي نجمعها للتواصل معك بشأن خدماتنا، وتحسين تجربتك، وإرسال معلومات تسويقية (بموافقتك).
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">حماية المعلومات</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                نتخذ إجراءات أمنية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التغيير أو الإفصاح.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">حقوقك</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                لديك الحق في الوصول إلى معلوماتك الشخصية وتصحيحها وحذفها. يمكنك التواصل معنا في أي وقت لممارسة هذه الحقوق.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">التواصل معنا</h2>
              <p className="text-muted-foreground leading-relaxed">
                إذا كانت لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا عبر نموذج الاتصال في موقعنا.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPage;
