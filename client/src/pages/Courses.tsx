import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/contexts/LanguageContext";
import { BookOpen, Orbit, Flame, Layers, Plane, Fuel, ChevronRight, Clock, GraduationCap } from "lucide-react";

const courses = [
  {
    id: 1,
    icon: Orbit,
    titleEn: "Basics of Orbital Mechanics",
    titleAr: "أساسيات الميكانيكا المدارية",
    descriptionEn: "Learn how objects move in space, from satellites to planets. Understand Kepler's laws, orbital elements, and transfer orbits.",
    descriptionAr: "تعلم كيف تتحرك الأجسام في الفضاء، من الأقمار الصناعية إلى الكواكب. افهم قوانين كبلر والعناصر المدارية ومدارات النقل.",
    durationEn: "4 hours",
    durationAr: "4 ساعات",
    level: "Beginner",
    levelAr: "مبتدئ",
    lessonsEn: [
      "Introduction to Orbital Motion",
      "Kepler's Three Laws of Planetary Motion",
      "Understanding Orbital Elements",
      "Circular vs Elliptical Orbits",
      "Hohmann Transfer Orbits",
      "Gravity Assists and Slingshots",
      "Lagrange Points Explained",
    ],
    lessonsAr: [
      "مقدمة في الحركة المدارية",
      "قوانين كبلر الثلاثة للحركة الكوكبية",
      "فهم العناصر المدارية",
      "المدارات الدائرية مقابل الإهليلجية",
      "مدارات النقل هوهمان",
      "المساعدات الجاذبية والمقاليع",
      "شرح نقاط لاغرانج",
    ],
  },
  {
    id: 2,
    icon: Flame,
    titleEn: "Rocket Propulsion Fundamentals",
    titleAr: "أساسيات دفع الصواريخ",
    descriptionEn: "Discover how rockets generate thrust and propel spacecraft. Learn about different engine types and propellant combinations.",
    descriptionAr: "اكتشف كيف تولد الصواريخ الدفع وتحرك المركبات الفضائية. تعرف على أنواع المحركات المختلفة وتركيبات الوقود.",
    durationEn: "5 hours",
    durationAr: "5 ساعات",
    level: "Beginner",
    levelAr: "مبتدئ",
    lessonsEn: [
      "Newton's Third Law and Rocket Motion",
      "The Rocket Equation Explained",
      "Specific Impulse: Measuring Engine Efficiency",
      "Liquid Rocket Engines",
      "Solid Rocket Motors",
      "Hybrid Rocket Engines",
      "Electric Propulsion Systems",
      "Nuclear Propulsion Concepts",
    ],
    lessonsAr: [
      "قانون نيوتن الثالث وحركة الصواريخ",
      "شرح معادلة الصاروخ",
      "النبضة النوعية: قياس كفاءة المحرك",
      "محركات الصواريخ السائلة",
      "محركات الصواريخ الصلبة",
      "محركات الصواريخ الهجينة",
      "أنظمة الدفع الكهربائي",
      "مفاهيم الدفع النووي",
    ],
  },
  {
    id: 3,
    icon: Layers,
    titleEn: "Rocket Staging",
    titleAr: "مراحل الصواريخ",
    descriptionEn: "Understand why rockets use multiple stages and how staging improves performance. Learn about different staging configurations.",
    descriptionAr: "افهم لماذا تستخدم الصواريخ مراحل متعددة وكيف تحسن المراحل الأداء. تعرف على تكوينات المراحل المختلفة.",
    durationEn: "3 hours",
    durationAr: "3 ساعات",
    level: "Beginner",
    levelAr: "مبتدئ",
    lessonsEn: [
      "Why Single-Stage Rockets Are Limited",
      "The Physics Behind Staging",
      "Serial vs Parallel Staging",
      "Optimal Stage Mass Ratios",
      "Famous Multi-Stage Rockets",
      "Reusable Stages: A New Era",
    ],
    lessonsAr: [
      "لماذا الصواريخ أحادية المرحلة محدودة",
      "الفيزياء وراء المراحل",
      "المراحل التسلسلية مقابل المتوازية",
      "نسب الكتلة المثلى للمراحل",
      "صواريخ متعددة المراحل شهيرة",
      "المراحل القابلة لإعادة الاستخدام: عصر جديد",
    ],
  },
  {
    id: 4,
    icon: Plane,
    titleEn: "Spacecraft vs Aircraft",
    titleAr: "المركبات الفضائية مقابل الطائرات",
    descriptionEn: "Explore the key differences between vehicles that fly in atmosphere versus those that travel through space.",
    descriptionAr: "استكشف الاختلافات الرئيسية بين المركبات التي تطير في الغلاف الجوي وتلك التي تسافر عبر الفضاء.",
    durationEn: "2 hours",
    durationAr: "ساعتان",
    level: "Beginner",
    levelAr: "مبتدئ",
    lessonsEn: [
      "Aerodynamic Lift vs Rocket Thrust",
      "Atmospheric Flight Principles",
      "Vacuum of Space: No Air Resistance",
      "Thermal Protection Systems",
      "Life Support Requirements",
      "Navigation and Control Differences",
    ],
    lessonsAr: [
      "الرفع الديناميكي الهوائي مقابل دفع الصاروخ",
      "مبادئ الطيران في الغلاف الجوي",
      "فراغ الفضاء: لا مقاومة هواء",
      "أنظمة الحماية الحرارية",
      "متطلبات دعم الحياة",
      "اختلافات الملاحة والتحكم",
    ],
  },
  {
    id: 5,
    icon: Fuel,
    titleEn: "Types of Rocket Fuels",
    titleAr: "أنواع وقود الصواريخ",
    descriptionEn: "Learn about different propellant types, their advantages, disadvantages, and where they're used in modern rockets.",
    descriptionAr: "تعرف على أنواع الوقود المختلفة ومزاياها وعيوبها وأين تُستخدم في الصواريخ الحديثة.",
    durationEn: "3 hours",
    durationAr: "3 ساعات",
    level: "Beginner",
    levelAr: "مبتدئ",
    lessonsEn: [
      "Liquid Hydrogen: The High-Performance Choice",
      "RP-1 Kerosene: Reliable and Dense",
      "Liquid Methane: The Future Fuel",
      "Solid Propellants: Simple and Powerful",
      "Hypergolic Propellants: Instant Ignition",
      "Oxidizers: LOX, N2O4, and More",
      "Cryogenic Storage Challenges",
      "Green Propellants: Environmental Considerations",
    ],
    lessonsAr: [
      "الهيدروجين السائل: الخيار عالي الأداء",
      "كيروسين RP-1: موثوق وكثيف",
      "الميثان السائل: وقود المستقبل",
      "الوقود الصلب: بسيط وقوي",
      "الوقود الهايبرغولي: اشتعال فوري",
      "المؤكسدات: LOX و N2O4 والمزيد",
      "تحديات التخزين المبرد",
      "الوقود الأخضر: الاعتبارات البيئية",
    ],
  },
];

export default function Courses() {
  const { t, language } = useLanguage();
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null);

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
            <BookOpen className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t("Aerospace Courses", "دورات الفضاء")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Beginner-friendly courses to start your journey into space engineering.",
              "دورات مناسبة للمبتدئين لبدء رحلتك في هندسة الفضاء."
            )}
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {courses.map((course, index) => {
            const Icon = course.icon;
            const isExpanded = expandedCourse === course.id;
            const lessons = language === "ar" ? course.lessonsAr : course.lessonsEn;

            return (
              <motion.div
                key={course.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-primary/50 transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">
                            {language === "ar" ? course.levelAr : course.level}
                          </Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            {language === "ar" ? course.durationAr : course.durationEn}
                          </div>
                        </div>
                        <CardTitle className="text-xl mb-2">
                          {language === "ar" ? course.titleAr : course.titleEn}
                        </CardTitle>
                        <CardDescription>
                          {language === "ar" ? course.descriptionAr : course.descriptionEn}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible>
                      <AccordionItem value="lessons" className="border-none">
                        <AccordionTrigger className="hover:no-underline py-2">
                          <div className="flex items-center gap-2 text-sm">
                            <GraduationCap className="w-4 h-4" />
                            {t(`${lessons.length} Lessons`, `${lessons.length} دروس`)}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2 mt-2">
                            {lessons.map((lesson, lessonIndex) => (
                              <li
                                key={lessonIndex}
                                className="flex items-center gap-2 text-sm text-muted-foreground"
                              >
                                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary shrink-0">
                                  {lessonIndex + 1}
                                </div>
                                {lesson}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-4">
            {t(
              "More courses coming soon! Stay tuned for advanced topics.",
              "المزيد من الدورات قريباً! ترقبوا المواضيع المتقدمة."
            )}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
