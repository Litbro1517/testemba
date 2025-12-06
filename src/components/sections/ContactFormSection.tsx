import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Send, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";

const ContactFormSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    agency: "",
    website: "",
    campaignType: "",
    message: "",
  });

  const campaignTypes = [
    { value: "facebook", label: "حملات فيسبوك" },
    { value: "google", label: "حملات جوجل" },
    { value: "instagram", label: "حملات انستجرام" },
    { value: "tiktok", label: "حملات تيك توك" },
    { value: "multiple", label: "حملات متعددة المنصات" },
    { value: "other", label: "أخرى" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("تم إرسال طلبك بنجاح!", {
      description: "سيتم التواصل معك في غضون 24 ساعة لتأكيد الموعد.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      agency: "",
      website: "",
      campaignType: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="section-padding bg-[#16498c] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#dcfe11]/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0094d9]/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#dcfe11]/20 text-[#dcfe11] text-sm font-medium mb-6">
              احجز موعدك
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              احجز لقاءك مع خبير معتمد الآن
            </h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              املأ النموذج وسيتواصل معك فريقنا لتحديد الموعد المناسب لك. الأماكن محدودة، احجز مكانك اليوم.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {[
                "تحليل شامل لحملاتك الحالية",
                "خطة تحسين مخصصة لوكالتك",
                "نصائح عملية من خبراء معتمدين",
              ].map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-[#dcfe11] shrink-0" />
                  <span>{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* Response Time */}
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white/10 border border-white/20">
              <Clock className="w-5 h-5 text-[#dcfe11]" />
              <span className="text-sm">
                سيتم التواصل معك في غضون <strong>24 ساعة</strong> لتأكيد الموعد
              </span>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-hero">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">الاسم الكامل *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="أدخل اسمك الكامل"
                      required
                      className="h-12"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@agency.com"
                      required
                      className="h-12"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone">رقم الهاتف *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+212 600 000 000"
                      required
                      className="h-12"
                    />
                  </div>

                  {/* Agency & Website Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="agency">اسم الوكالة *</Label>
                      <Input
                        id="agency"
                        name="agency"
                        value={formData.agency}
                        onChange={handleChange}
                        placeholder="اسم وكالتك"
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website">موقع الويب *</Label>
                      <Input
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder="www.agency.com"
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  {/* Campaign Type */}
                  <div className="space-y-2">
                    <Label htmlFor="campaignType">نوع الحملات *</Label>
                    <Select
                      value={formData.campaignType}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, campaignType: value }))
                      }
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="اختر نوع الحملات..." />
                      </SelectTrigger>
                      <SelectContent>
                        {campaignTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">رسالة إضافية (اختياري)</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="أي معلومات إضافية تود مشاركتها..."
                      rows={3}
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="hero"
                    size="xl"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin">⏳</span>
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        احجز موعدك الآن
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
