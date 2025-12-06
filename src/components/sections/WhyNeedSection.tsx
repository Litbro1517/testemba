import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, Target, TrendingDown } from "lucide-react";

const WhyNeedSection = () => {
  const challenges = [
    {
      icon: Wallet,
      title: "ضياع الميزانيات",
      description: "إنفاق كبير على الإعلانات دون الحصول على نتائج ملموسة",
      stat: "+47%",
      statLabel: "ارتفاع تكاليف الإعلانات الرقمية",
    },
    {
      icon: Target,
      title: "غياب الاستراتيجية",
      description: "نقص التخطيط المنهجي يؤدي إلى حملات عشوائية وغير مستهدفة",
      stat: "-38%",
      statLabel: "انخفاض معدلات التحويل للحملات غير المستهدفة",
    },
    {
      icon: TrendingDown,
      title: "تغيّر سلوك المسافرين",
      description: "احتياجات وتوقعات المسافرين في تطور مستمر تتطلب استراتيجيات جديدة",
      stat: "72%",
      statLabel: "من الوكالات لا تقيس العائد على الاستثمار بدقة",
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            التحديات
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            لماذا تحتاج وكالتك إلى هذا اللقاء؟
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            قطاع السياحة يواجه تحديات متعددة في التسويق الرقمي. تعرف على المشاكل الأساسية التي نساعدك في حلها.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" className="h-full text-center p-2">
                <CardContent className="pt-8 pb-6">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent mx-auto mb-6 flex items-center justify-center">
                    <challenge.icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                    {challenge.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {challenge.description}
                  </p>

                  {/* Stat */}
                  <div className="pt-4 border-t border-border">
                    <div className="text-3xl font-heading font-bold text-primary mb-1">
                      {challenge.stat}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {challenge.statLabel}
                    </p>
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

export default WhyNeedSection;
