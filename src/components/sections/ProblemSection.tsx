import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, BarChart3, PieChart, Clock } from "lucide-react";

const ProblemSection = () => {
  const problems = [
    {
      icon: DollarSign,
      title: "صعوبة التحكم في تكلفة الاكتساب",
      description: "ارتفاع تكاليف الإعلانات الرقمية والمنافسة الشديدة على الكلمات المفتاحية المهمة",
      stat: "+47%",
      statDetail: "ارتفاع تكاليف الإعلانات الرقمية خلال السنتين الماضيتين",
    },
    {
      icon: BarChart3,
      title: "ضعف أداء الحملات الإعلانية",
      description: "انخفاض معدلات التحويل وصعوبة الوصول إلى الجمهور المستهدف المناسب",
      stat: "-38%",
      statDetail: "متوسط انخفاض معدلات التحويل للحملات غير المستهدفة",
    },
    {
      icon: PieChart,
      title: "غياب تحليل دقيق للنتائج",
      description: "نقص البيانات والتحليلات الدقيقة لاتخاذ قرارات تسويقية مستنيرة",
      stat: "72%",
      statDetail: "من وكالات السياحة لا تقيس العائد على الاستثمار بدقة",
    },
    {
      icon: Clock,
      title: "الاعتماد على تجارب غير احترافية",
      description: "استخدام أساليب قديمة أو غير فعّالة لا تتوافق مع متطلبات السوق الحالية",
      stat: "63%",
      statDetail: "من الوكالات تستخدم استراتيجيات لم تُحدّث منذ أكثر من 3 سنوات",
    },
  ];

  return (
    <section className="section-padding bg-primary/5">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-destructive/10 text-destructive text-sm font-medium mb-4">
            المشكلة
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            التحديات الحقيقية التي تواجه وكالات التسويق السياحي
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نفهم تمامًا الصعوبات التي تمر بها وكالتك في عالم التسويق الرقمي المتغير باستمرار.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="bordered" className="h-full overflow-hidden">
                <CardContent className="p-6 flex gap-5">
                  {/* Icon */}
                  <div className="shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center">
                      <problem.icon className="w-7 h-7 text-destructive" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {problem.description}
                    </p>
                    <div className="flex items-center gap-3 pt-3 border-t border-border">
                      <span className="text-2xl font-heading font-bold text-destructive">
                        {problem.stat}
                      </span>
                      <span className="text-xs text-muted-foreground leading-tight">
                        {problem.statDetail}
                      </span>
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

export default ProblemSection;
