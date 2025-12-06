import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Calendar, Users, Clock, Globe, Award } from "lucide-react";

const InfoPage = () => {
  const eventDetails = [
    { icon: Calendar, label: "التاريخ", value: "26 يناير - 2 فبراير 2026" },
    { icon: MapPin, label: "المكان", value: "باريس، فرنسا" },
    { icon: Users, label: "المشاركون", value: "أكثر من 500 مشارك" },
    { icon: Award, label: "الخبراء", value: "+50 خبير معتمد" },
    { icon: Clock, label: "مدة الحدث", value: "7 أيام" },
    { icon: Globe, label: "اللغة", value: "العربية والفرنسية" },
  ];

  const faqs = [
    {
      question: "ما هو الهدف من هذا الحدث؟",
      answer: "يهدف الحدث إلى جمع المحترفين والخبراء في مجال التسويق السياحي لتبادل الخبرات وتقديم استشارات مهنية لتحسين أداء الحملات الإعلانية لوكالات السفر والسياحة.",
    },
    {
      question: "من يمكنه المشاركة؟",
      answer: "الحدث مفتوح لجميع المهتمين بالتسويق السياحي، بما في ذلك مدراء التسويق في وكالات السفر، وأصحاب الوكالات السياحية، والمسوقين الرقميين.",
    },
    {
      question: "كيف يمكنني التسجيل؟",
      answer: "يمكنك التسجيل من خلال ملء نموذج التسجيل في الصفحة الرئيسية. سيتم التواصل معك خلال 24 ساعة لتأكيد موعدك.",
    },
    {
      question: "هل هناك تكلفة للمشاركة؟",
      answer: "للحصول على تفاصيل التكلفة والباقات المتاحة، يرجى التواصل معنا من خلال نموذج التسجيل.",
    },
    {
      question: "ماذا سأحصل عليه من هذا اللقاء؟",
      answer: "ستحصل على تحليل شامل لحملاتك الحالية، وخطة تحسين مخصصة، ونصائح عملية من خبراء معتمدين، بالإضافة إلى فرصة للتعاون المستمر بعد الجلسة.",
    },
  ];

  return (
    <div className="min-h-screen" dir="rtl">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                المعلومات الأساسية
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto leading-relaxed">
                كل ما تحتاج معرفته عن أسبوع التوظيف لخبراء الميديا 2026
              </p>
            </motion.div>
          </div>
        </section>

        {/* Event Details */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                تفاصيل الحدث
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {eventDetails.map((detail, index) => (
                <motion.div
                  key={detail.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="elevated" className="text-center">
                    <CardContent className="pt-6 pb-6">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                        <detail.icon className="w-7 h-7 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{detail.label}</p>
                      <p className="font-heading font-bold text-lg text-foreground">
                        {detail.value}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                الأسئلة الشائعة
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                إجابات على أكثر الأسئلة شيوعًا حول الحدث والمشاركة فيه.
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">{faq.question}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Documents Placeholder */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                الملفات والوثائق
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                حمّل الملفات والوثائق المتعلقة بالحدث.
              </p>
              <div className="bg-muted rounded-2xl p-12">
                <p className="text-muted-foreground">
                  مكان مخصص لإضافة روابط تحميل الملفات والوثائق
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InfoPage;
