import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { Info, Target, Eye, Heart, Rocket, Users, BookOpen, Globe } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-20">
      <div className="container py-12">
        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Info className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t("About SpaceMindra", "حول SpaceMindra")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Learn about our mission to make aerospace education accessible to everyone.",
              "تعرف على مهمتنا لجعل تعليم الفضاء متاحاً للجميع."
            )}
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{t("Our Mission", "مهمتنا")}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {t(
                    "SpaceMindra is dedicated to democratizing aerospace education. We believe that understanding space science and engineering should not be limited to those with access to expensive universities or specialized programs. Our mission is to provide free, high-quality educational resources that inspire the next generation of space explorers, engineers, and scientists.",
                    "SpaceMindra مكرسة لإضفاء الطابع الديمقراطي على تعليم الفضاء. نؤمن بأن فهم علوم وهندسة الفضاء لا ينبغي أن يقتصر على من لديهم إمكانية الوصول إلى جامعات باهظة الثمن أو برامج متخصصة. مهمتنا هي توفير موارد تعليمية مجانية وعالية الجودة تلهم الجيل القادم من مستكشفي الفضاء والمهندسين والعلماء."
                  )}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{t("Our Vision", "رؤيتنا")}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {t(
                    "We envision a world where anyone, regardless of their background or location, can learn about the wonders of space exploration. From understanding how rocket engines work to calculating orbital mechanics, we want to make these concepts accessible and engaging. Our vision is to be the go-to platform for aerospace education worldwide.",
                    "نتصور عالماً يمكن لأي شخص فيه، بغض النظر عن خلفيته أو موقعه، أن يتعلم عن عجائب استكشاف الفضاء. من فهم كيفية عمل محركات الصواريخ إلى حساب الميكانيكا المدارية، نريد جعل هذه المفاهيم متاحة وجذابة. رؤيتنا هي أن نكون المنصة المفضلة لتعليم الفضاء في جميع أنحاء العالم."
                  )}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* What We Offer */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-center mb-8">
            {t("What We Offer", "ما نقدمه")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                titleEn: "Educational Courses",
                titleAr: "دورات تعليمية",
                descEn: "Beginner-friendly courses covering orbital mechanics, propulsion, and more.",
                descAr: "دورات مناسبة للمبتدئين تغطي الميكانيكا المدارية والدفع والمزيد.",
              },
              {
                icon: Rocket,
                titleEn: "Rocket Engine Database",
                titleAr: "قاعدة بيانات المحركات",
                descEn: "Detailed specifications of famous rocket engines from around the world.",
                descAr: "مواصفات تفصيلية لمحركات الصواريخ الشهيرة من جميع أنحاء العالم.",
              },
              {
                icon: Globe,
                titleEn: "Space Calculators",
                titleAr: "حاسبات الفضاء",
                descEn: "Interactive tools to calculate delta-V, escape velocity, and orbital periods.",
                descAr: "أدوات تفاعلية لحساب دلتا-في وسرعة الإفلات والفترات المدارية.",
              },
              {
                icon: Users,
                titleEn: "Astronaut Training Info",
                titleAr: "معلومات تدريب رواد الفضاء",
                descEn: "Learn what it takes to become an astronaut and test yourself with our quiz.",
                descAr: "تعرف على ما يتطلبه الأمر لتصبح رائد فضاء واختبر نفسك مع اختبارنا.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.titleEn}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="h-full text-center">
                    <CardContent className="pt-6">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-2">
                        {t(item.titleEn, item.titleAr)}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {t(item.descEn, item.descAr)}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Creator Info */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>{t("About the Creator", "عن المنشئ")}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {t(
                  "SpaceMindra was created by a passionate aerospace enthusiast who believes in the power of education to inspire and transform lives. With a deep love for space exploration and a commitment to making complex topics accessible, this platform was built to share the wonder of the cosmos with learners around the world.",
                  "تم إنشاء SpaceMindra بواسطة متحمس شغوف بالفضاء يؤمن بقوة التعليم في إلهام وتحويل الحياة. مع حب عميق لاستكشاف الفضاء والتزام بجعل المواضيع المعقدة متاحة، تم بناء هذه المنصة لمشاركة عجائب الكون مع المتعلمين حول العالم."
                )}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  "The platform is continuously updated with new content, calculators, and features. We welcome feedback and suggestions from our community to make SpaceMindra even better.",
                  "يتم تحديث المنصة باستمرار بمحتوى جديد وحاسبات وميزات. نرحب بالتعليقات والاقتراحات من مجتمعنا لجعل SpaceMindra أفضل."
                )}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <h2 className="text-2xl font-bold mb-8">
            {t("Our Values", "قيمنا")}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { en: "Accessibility", ar: "إمكانية الوصول" },
              { en: "Accuracy", ar: "الدقة" },
              { en: "Inspiration", ar: "الإلهام" },
              { en: "Community", ar: "المجتمع" },
              { en: "Innovation", ar: "الابتكار" },
            ].map((value, index) => (
              <motion.div
                key={value.en}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="px-6 py-3 rounded-full bg-primary/10 text-primary font-medium"
              >
                {t(value.en, value.ar)}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
