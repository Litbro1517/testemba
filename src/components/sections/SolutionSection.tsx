import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, TrendingUp, Target, Handshake } from "lucide-react";

const SolutionSection = () => {
  const benefits = [
    {
      icon: CheckCircle2,
      title: "تحليل أولي للحملات",
      description: "فهم نقاط القوة والضعف في استراتيجياتك الحالية وتحديد فرص التحسين الفوري",
      stat: "+45%",
      statLabel: "تحسين الأداء بعد التحليل الأولي",
    },
    {
      icon: Target,
      title: "خطة تحسين مخصّصة",
      description: "استراتيجيات مصممة خصيصًا لتحديات وفرص قطاع السياحة الحالية",
      stat: "+60%",
      statLabel: "زيادة العائد على الاستثمار",
    },
    {
      icon: TrendingUp,
      title: "نصائح عملية",
      description: "تقنيات مجربة ومختبرة لزيادة معدلات التحويل وتحسين العائد على الاستثمار",
      stat: "-35%",
      statLabel: "تخفيض تكلفة اكتساب العميل",
    },
    {
      icon: Handshake,
      title: "تعاون مستمر",
      description: "فرصة للاستفادة من دعم مستمر لتنفيذ الاستراتيجيات وتحقيق النتائج المرجوة",
      stat: "90%",
      statLabel: "من العملاء يحققون أهدافهم خلال 3 أشهر",
    },
  ];

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            الحل
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            لقاء مهني مع خبير معتمد لتحسين أداء حملاتك فورًا
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            خلال هذا اللقاء، ستحصل وكالتك على استشارة شاملة ومخصصة لتحسين حملاتك الإعلانية.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="feature" className="h-full">
                <CardContent className="p-8">
                  <div className="flex items-start gap-5">
                    {/* Check Icon */}
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                      <benefit.icon className="w-6 h-6 text-primary-foreground" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                        ✔ {benefit.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {benefit.description}
                      </p>
                      
                      {/* Stat Badge */}
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10">
                        <span className="text-xl font-heading font-bold text-primary">
                          {benefit.stat}
                        </span>
                        <span className="text-sm text-primary/80">
                          {benefit.statLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
