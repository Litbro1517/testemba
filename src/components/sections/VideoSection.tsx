import { motion } from "framer-motion";
import { Play } from "lucide-react";

const VideoSection = () => {
  return (
    <section id="video" className="section-padding bg-muted">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            ما الذي ستحصل عليه خلال هذا اللقاء؟
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            شاهد هذا الفيديو القصير لتتعرف على كيفية تحسين أداء حملاتك الإعلانية وزيادة عائد الاستثمار لوكالتك السياحية.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-hero group cursor-pointer">
            {/* Video Placeholder - Replace with actual video */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDYwIEwgNjAgMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50" />
            </div>

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-secondary flex items-center justify-center shadow-glow group-hover:shadow-hero transition-shadow duration-300"
              >
                <Play className="w-8 h-8 md:w-10 md:h-10 text-secondary-foreground fill-secondary-foreground mr-[-4px]" />
              </motion.div>
            </div>

            {/* Video Info Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-primary/90 to-transparent">
              <p className="text-primary-foreground font-medium text-lg">
                فيديو توضيحي - 3 دقائق
              </p>
            </div>
          </div>

          {/* Video Note */}
          <p className="text-center text-muted-foreground mt-6 text-sm">
            * المكان مخصص لإضافة فيديو توضيحي يشرح تفاصيل اللقاء والفوائد المتوقعة
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
