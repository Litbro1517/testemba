import { motion } from "framer-motion";
import { FileText, Phone, CalendarCheck, Video, CheckSquare } from "lucide-react";

const ProcessSection = () => {
  const steps = [
    {
      number: "1",
      icon: FileText,
      title: "تعبئة النموذج",
      description: "أكمل معلوماتك في نموذج التسجيل البسيط",
      timing: "دقيقتان",
    },
    {
      number: "2",
      icon: Phone,
      title: "التواصل من الفريق",
      description: "سيتواصل معك فريقنا للتأكد من المعلومات",
      timing: "24 ساعة",
    },
    {
      number: "3",
      icon: CalendarCheck,
      title: "تحديد الموعد",
      description: "اختر الموعد المناسب عبر منصة Coin Carrière",
      timing: "3 أيام",
    },
    {
      number: "4",
      icon: Video,
      title: "إجراء اللقاء",
      description: "لقاء مباشر مع الخبير لمناقشة وتحليل حملاتك",
      timing: "45-60 دقيقة",
    },
    {
      number: "5",
      icon: CheckSquare,
      title: "استلام التوصيات",
      description: "احصل على خطة مفصلة لتحسين حملاتك",
      timing: "48 ساعة",
    },
  ];

  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
            الخطوات
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            كيف تتم العملية؟
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            خمس خطوات بسيطة تفصلك عن تحسين أداء حملاتك الإعلانية وزيادة العائد على الاستثمار.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line - Desktop */}
          <div className="hidden md:block absolute top-24 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary via-secondary to-primary" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center"
              >
                {/* Step Circle */}
                <div className="relative z-10 mx-auto mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 rounded-2xl bg-card shadow-elegant flex flex-col items-center justify-center mx-auto border-2 border-primary/20 hover:border-primary transition-colors"
                  >
                    <span className="text-xs text-muted-foreground mb-1">خطوة</span>
                    <span className="text-2xl font-heading font-bold text-primary">{step.number}</span>
                  </motion.div>
                  
                  {/* Icon Badge */}
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-secondary flex items-center justify-center shadow-sm">
                    <step.icon className="w-5 h-5 text-secondary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {step.description}
                </p>
                
                {/* Timing Badge */}
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {step.timing}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
