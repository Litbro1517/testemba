import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const TermsPage = () => {
  return (
    <div className="min-h-screen" dir="rtl">
      <Header />
      <main className="pt-20">
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              الشروط والأحكام
            </h1>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom max-w-4xl">
            <div className="prose prose-lg max-w-none text-foreground">
              <h2 className="font-heading text-2xl font-bold mb-4">قبول الشروط</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                باستخدامك لهذا الموقع وخدماتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء منها، يرجى عدم استخدام خدماتنا.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">وصف الخدمات</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                نقدم خدمات استشارية في مجال التسويق السياحي الرقمي، بما في ذلك تحليل الحملات الإعلانية وتقديم توصيات لتحسين الأداء.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">التسجيل والحجز</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                عند التسجيل في خدماتنا، يجب تقديم معلومات صحيحة ودقيقة. نحتفظ بالحق في رفض أي طلب تسجيل أو إلغائه.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">الملكية الفكرية</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                جميع المحتويات المقدمة خلال الاستشارات محمية بموجب حقوق الملكية الفكرية ولا يجوز نسخها أو توزيعها دون إذن كتابي.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">تحديد المسؤولية</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                نقدم استشاراتنا بناءً على خبرتنا ومعرفتنا، لكننا لا نضمن نتائج محددة. المستخدم مسؤول عن تطبيق التوصيات المقدمة.
              </p>

              <h2 className="font-heading text-2xl font-bold mb-4">التعديلات</h2>
              <p className="text-muted-foreground leading-relaxed">
                نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم نشر أي تغييرات على هذه الصفحة.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TermsPage;
