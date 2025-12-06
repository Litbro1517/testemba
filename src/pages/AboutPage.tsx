import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Award, Globe } from "lucide-react";

const AboutPage = () => {
  const values = [
    {
      icon: Users,
      title: "الخبرة المتخصصة",
      description: "فريق من الخبراء المعتمدين في مجال التسويق السياحي مع سنوات من الخبرة العملية.",
    },
    {
      icon: Target,
      title: "النتائج الملموسة",
      description: "نركز على تحقيق نتائج حقيقية وقابلة للقياس لعملائنا من وكالات السياحة.",
    },
    {
      icon: Award,
      title: "الجودة والاحترافية",
      description: "نلتزم بأعلى معايير الجودة في كل استشارة وخدمة نقدمها لعملائنا.",
    },
    {
      icon: Globe,
      title: "الرؤية العالمية",
      description: "نواكب أحدث التطورات في مجال التسويق الرقمي على المستوى العالمي.",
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
                من نحن
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto leading-relaxed">
                Coin Carrière هي منصة متخصصة في تقديم الاستشارات والتدريب في مجال التسويق السياحي الرقمي، نساعد وكالات السفر والسياحة على تحقيق أفضل النتائج من حملاتها الإعلانية.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  مهمتنا
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                  نساعد وكالات السياحة على النمو والنجاح
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  نؤمن بأن كل وكالة سياحية تستحق الوصول إلى خبرات تسويقية احترافية. لذلك نقدم استشارات متخصصة تساعدك على تحسين أداء حملاتك الإعلانية وزيادة العائد على الاستثمار.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  فريقنا يضم خبراء معتمدين في إعلانات جوجل وفيسبوك وانستجرام، مع خبرة واسعة في قطاع السياحة والسفر.
                </p>
              </motion.div>

              {/* Video Placeholder */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative aspect-video rounded-2xl overflow-hidden shadow-hero bg-primary/10"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-muted-foreground">مكان مخصص لفيديو تعريفي</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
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
                قيمنا ومبادئنا
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                نلتزم بمجموعة من القيم الأساسية التي توجه عملنا وتضمن تقديم أفضل خدمة لعملائنا.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="elevated" className="h-full text-center">
                    <CardContent className="pt-8 pb-6">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                        <value.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section Placeholder */}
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
                فريقنا
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                فريق من الخبراء المتخصصين في التسويق الرقمي وقطاع السياحة.
              </p>
              <div className="bg-muted rounded-2xl p-12">
                <p className="text-muted-foreground">
                  مكان مخصص لإضافة صور وأسماء أعضاء الفريق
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

export default AboutPage;
