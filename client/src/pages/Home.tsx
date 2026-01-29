import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Rocket,
  BookOpen,
  Flame,
  Calculator,
  Satellite,
  Users,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Flame,
    titleEn: "Rocket Engines",
    titleAr: "محركات الصواريخ",
    descEn: "Explore detailed specifications of famous rocket engines",
    descAr: "استكشف المواصفات التفصيلية لمحركات الصواريخ الشهيرة",
    path: "/engines",
  },
  {
    icon: Calculator,
    titleEn: "Space Calculators",
    titleAr: "حاسبات الفضاء",
    descEn: "Calculate Delta-V, escape velocity, orbital periods and more",
    descAr: "احسب دلتا-في، سرعة الإفلات، الفترات المدارية والمزيد",
    path: "/calculators",
  },
  {
    icon: BookOpen,
    titleEn: "Courses",
    titleAr: "الدورات",
    descEn: "Learn aerospace fundamentals with beginner-friendly courses",
    descAr: "تعلم أساسيات الفضاء مع دورات مناسبة للمبتدئين",
    path: "/courses",
  },
  {
    icon: Users,
    titleEn: "Astronauts",
    titleAr: "رواد الفضاء",
    descEn: "Discover what it takes to become an astronaut",
    descAr: "اكتشف ما يتطلبه الأمر لتصبح رائد فضاء",
    path: "/astronauts",
  },
  {
    icon: Satellite,
    titleEn: "Space Missions",
    titleAr: "البعثات الفضائية",
    descEn: "Journey through historic and ongoing space missions",
    descAr: "رحلة عبر البعثات الفضائية التاريخية والجارية",
    path: "/missions",
  },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background to-background" />
        
        {/* Rocket illustration */}
        <motion.div
          className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 opacity-20"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 0.2 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <Rocket className="w-full h-full text-primary" />
        </motion.div>

        <div className="container relative z-10 text-center px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              <span className="text-primary font-medium">
                {t("Aerospace Education Platform", "منصة تعليم الفضاء")}
              </span>
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
              <span className="gradient-text">
                {t("Welcome to SpaceMindra", "مرحباً بك في SpaceMindra")}
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
              {t(
                "Your Gateway to Space Engineering",
                "بوابتك إلى هندسة الفضاء"
              )}
            </p>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              {t(
                "Explore rocket engines, master space calculations, learn from courses, and discover the wonders of space exploration.",
                "استكشف محركات الصواريخ، أتقن حسابات الفضاء، تعلم من الدورات، واكتشف عجائب استكشاف الفضاء."
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/courses">
                <Button size="lg" className="gap-2 text-lg px-8">
                  <Rocket className="w-5 h-5" />
                  {t("Explore", "استكشف")}
                </Button>
              </Link>
              <Link href="/calculators">
                <Button size="lg" variant="outline" className="gap-2 text-lg px-8">
                  <Calculator className="w-5 h-5" />
                  {t("Try Calculators", "جرب الحاسبات")}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronRight className="w-8 h-8 text-muted-foreground rotate-90" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("Discover Space Engineering", "اكتشف هندسة الفضاء")}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t(
                "Everything you need to start your journey into aerospace",
                "كل ما تحتاجه لبدء رحلتك في مجال الفضاء"
              )}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.path}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href={feature.path}>
                    <Card className="h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 cursor-pointer group">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <CardTitle className="group-hover:text-primary transition-colors">
                          {t(feature.titleEn, feature.titleAr)}
                        </CardTitle>
                        <CardDescription>
                          {t(feature.descEn, feature.descAr)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                          {t("Learn more", "اعرف المزيد")}
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "6+", labelEn: "Calculators", labelAr: "حاسبات" },
              { value: "5+", labelEn: "Courses", labelAr: "دورات" },
              { value: "10+", labelEn: "Rocket Engines", labelAr: "محركات" },
              { value: "5+", labelEn: "Space Missions", labelAr: "بعثات" },
            ].map((stat, index) => (
              <motion.div
                key={stat.labelEn}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">
                  {t(stat.labelEn, stat.labelAr)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("Ready to Explore Space?", "مستعد لاستكشاف الفضاء؟")}
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              {t(
                "Start your aerospace journey today with our comprehensive educational resources.",
                "ابدأ رحلتك في مجال الفضاء اليوم مع مواردنا التعليمية الشاملة."
              )}
            </p>
            <Link href="/courses">
              <Button size="lg" className="gap-2">
                <Rocket className="w-5 h-5" />
                {t("Get Started", "ابدأ الآن")}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
