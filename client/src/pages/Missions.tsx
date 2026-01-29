import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
import { Satellite, Moon, Rocket, Globe, Calendar, ChevronRight, CheckCircle2 } from "lucide-react";

const missions = [
  {
    id: "apollo",
    nameEn: "Apollo Program",
    nameAr: "برنامج أبولو",
    icon: Moon,
    statusEn: "Completed",
    statusAr: "مكتمل",
    yearsEn: "1961-1972",
    yearsAr: "1961-1972",
    summaryEn: "NASA's legendary program that achieved the first human Moon landing. Apollo 11 made history on July 20, 1969, when Neil Armstrong and Buzz Aldrin became the first humans to walk on the lunar surface.",
    summaryAr: "برنامج ناسا الأسطوري الذي حقق أول هبوط بشري على القمر. صنع أبولو 11 التاريخ في 20 يوليو 1969، عندما أصبح نيل أرمسترونغ وباز ألدرين أول البشر الذين يمشون على سطح القمر.",
    timelineEn: [
      { year: "1961", event: "President Kennedy announces Moon goal" },
      { year: "1967", event: "Apollo 1 fire tragedy" },
      { year: "1968", event: "Apollo 8 orbits the Moon" },
      { year: "1969", event: "Apollo 11 lands on the Moon" },
      { year: "1970", event: "Apollo 13 'successful failure'" },
      { year: "1972", event: "Apollo 17 - last Moon mission" },
    ],
    timelineAr: [
      { year: "1961", event: "الرئيس كينيدي يعلن هدف القمر" },
      { year: "1967", event: "مأساة حريق أبولو 1" },
      { year: "1968", event: "أبولو 8 يدور حول القمر" },
      { year: "1969", event: "أبولو 11 يهبط على القمر" },
      { year: "1970", event: "أبولو 13 'الفشل الناجح'" },
      { year: "1972", event: "أبولو 17 - آخر مهمة قمرية" },
    ],
    statsEn: [
      { label: "Missions", value: "17" },
      { label: "Moon Landings", value: "6" },
      { label: "Astronauts on Moon", value: "12" },
      { label: "Moon Rocks Returned", value: "382 kg" },
    ],
    statsAr: [
      { label: "المهمات", value: "17" },
      { label: "الهبوطات القمرية", value: "6" },
      { label: "رواد على القمر", value: "12" },
      { label: "صخور قمرية", value: "382 كجم" },
    ],
  },
  {
    id: "artemis",
    nameEn: "Artemis Program",
    nameAr: "برنامج أرتميس",
    icon: Rocket,
    statusEn: "Active",
    statusAr: "نشط",
    yearsEn: "2017-Present",
    yearsAr: "2017-الحاضر",
    summaryEn: "NASA's program to return humans to the Moon and establish sustainable lunar exploration. Artemis aims to land the first woman and first person of color on the Moon, paving the way for Mars missions.",
    summaryAr: "برنامج ناسا لإعادة البشر إلى القمر وإنشاء استكشاف قمري مستدام. يهدف أرتميس إلى إنزال أول امرأة وأول شخص ملون على القمر، ممهداً الطريق لمهمات المريخ.",
    timelineEn: [
      { year: "2017", event: "Artemis program announced" },
      { year: "2022", event: "Artemis I uncrewed test flight" },
      { year: "2025", event: "Artemis II crewed lunar flyby (planned)" },
      { year: "2026", event: "Artemis III lunar landing (planned)" },
      { year: "2028+", event: "Lunar Gateway construction" },
    ],
    timelineAr: [
      { year: "2017", event: "الإعلان عن برنامج أرتميس" },
      { year: "2022", event: "رحلة اختبار أرتميس 1 غير المأهولة" },
      { year: "2025", event: "تحليق أرتميس 2 المأهول حول القمر (مخطط)" },
      { year: "2026", event: "هبوط أرتميس 3 على القمر (مخطط)" },
      { year: "2028+", event: "بناء بوابة القمر" },
    ],
    statsEn: [
      { label: "Launch Vehicle", value: "SLS" },
      { label: "Spacecraft", value: "Orion" },
      { label: "Lander", value: "Starship HLS" },
      { label: "Target Year", value: "2026" },
    ],
    statsAr: [
      { label: "مركبة الإطلاق", value: "SLS" },
      { label: "المركبة الفضائية", value: "أوريون" },
      { label: "المركبة الهابطة", value: "Starship HLS" },
      { label: "السنة المستهدفة", value: "2026" },
    ],
  },
  {
    id: "mars-rovers",
    nameEn: "Mars Rovers",
    nameAr: "مركبات المريخ",
    icon: Globe,
    statusEn: "Active",
    statusAr: "نشط",
    yearsEn: "1997-Present",
    yearsAr: "1997-الحاضر",
    summaryEn: "NASA's robotic exploration of Mars through a series of increasingly capable rovers. From Sojourner to Perseverance, these robots have revolutionized our understanding of the Red Planet.",
    summaryAr: "استكشاف ناسا الروبوتي للمريخ من خلال سلسلة من المركبات ذات القدرات المتزايدة. من سوجورنر إلى بيرسيفيرانس، أحدثت هذه الروبوتات ثورة في فهمنا للكوكب الأحمر.",
    timelineEn: [
      { year: "1997", event: "Sojourner - first Mars rover" },
      { year: "2004", event: "Spirit and Opportunity land" },
      { year: "2012", event: "Curiosity begins exploration" },
      { year: "2021", event: "Perseverance lands with Ingenuity helicopter" },
      { year: "2024", event: "Perseverance continues sample collection" },
    ],
    timelineAr: [
      { year: "1997", event: "سوجورنر - أول مركبة مريخية" },
      { year: "2004", event: "هبوط سبيريت وأوبورتيونيتي" },
      { year: "2012", event: "كيوريوسيتي يبدأ الاستكشاف" },
      { year: "2021", event: "هبوط بيرسيفيرانس مع مروحية إنجينويتي" },
      { year: "2024", event: "بيرسيفيرانس يواصل جمع العينات" },
    ],
    statsEn: [
      { label: "Total Rovers", value: "5" },
      { label: "Currently Active", value: "2" },
      { label: "Longest Mission", value: "15+ years" },
      { label: "Distance Driven", value: "75+ km" },
    ],
    statsAr: [
      { label: "إجمالي المركبات", value: "5" },
      { label: "النشطة حالياً", value: "2" },
      { label: "أطول مهمة", value: "15+ سنة" },
      { label: "المسافة المقطوعة", value: "75+ كم" },
    ],
  },
  {
    id: "iss",
    nameEn: "International Space Station",
    nameAr: "محطة الفضاء الدولية",
    icon: Satellite,
    statusEn: "Active",
    statusAr: "نشط",
    yearsEn: "1998-Present",
    yearsAr: "1998-الحاضر",
    summaryEn: "The largest human-made structure in space, serving as a microgravity research laboratory. A collaboration between NASA, Roscosmos, ESA, JAXA, and CSA, the ISS has been continuously occupied since 2000.",
    summaryAr: "أكبر هيكل من صنع الإنسان في الفضاء، يعمل كمختبر أبحاث الجاذبية الصغرى. تعاون بين ناسا وروسكوزموس وإيسا وجاكسا وCSA، وقد كانت المحطة مأهولة باستمرار منذ عام 2000.",
    timelineEn: [
      { year: "1998", event: "First module Zarya launched" },
      { year: "2000", event: "First permanent crew arrives" },
      { year: "2011", event: "Station assembly complete" },
      { year: "2020", event: "First commercial crew mission" },
      { year: "2030", event: "Planned deorbit (extended)" },
    ],
    timelineAr: [
      { year: "1998", event: "إطلاق أول وحدة زاريا" },
      { year: "2000", event: "وصول أول طاقم دائم" },
      { year: "2011", event: "اكتمال تجميع المحطة" },
      { year: "2020", event: "أول مهمة طاقم تجارية" },
      { year: "2030", event: "الخروج المخطط من المدار (ممتد)" },
    ],
    statsEn: [
      { label: "Orbit Altitude", value: "408 km" },
      { label: "Crew Capacity", value: "6-7" },
      { label: "Mass", value: "420,000 kg" },
      { label: "Solar Array Span", value: "109 m" },
    ],
    statsAr: [
      { label: "ارتفاع المدار", value: "408 كم" },
      { label: "سعة الطاقم", value: "6-7" },
      { label: "الكتلة", value: "420,000 كجم" },
      { label: "امتداد الألواح الشمسية", value: "109 م" },
    ],
  },
  {
    id: "spacex",
    nameEn: "SpaceX Missions",
    nameAr: "مهمات SpaceX",
    icon: Rocket,
    statusEn: "Active",
    statusAr: "نشط",
    yearsEn: "2002-Present",
    yearsAr: "2002-الحاضر",
    summaryEn: "SpaceX has revolutionized spaceflight with reusable rockets and ambitious goals. From Falcon 9 to Starship, the company is working toward making humanity multiplanetary.",
    summaryAr: "أحدثت SpaceX ثورة في رحلات الفضاء بالصواريخ القابلة لإعادة الاستخدام والأهداف الطموحة. من Falcon 9 إلى Starship، تعمل الشركة نحو جعل البشرية متعددة الكواكب.",
    timelineEn: [
      { year: "2008", event: "Falcon 1 reaches orbit" },
      { year: "2012", event: "Dragon docks with ISS" },
      { year: "2015", event: "First Falcon 9 landing" },
      { year: "2020", event: "First crewed Dragon mission" },
      { year: "2024", event: "Starship orbital tests" },
    ],
    timelineAr: [
      { year: "2008", event: "Falcon 1 يصل المدار" },
      { year: "2012", event: "Dragon يرسو مع المحطة الدولية" },
      { year: "2015", event: "أول هبوط لـ Falcon 9" },
      { year: "2020", event: "أول مهمة Dragon مأهولة" },
      { year: "2024", event: "اختبارات Starship المدارية" },
    ],
    statsEn: [
      { label: "Falcon 9 Launches", value: "300+" },
      { label: "Booster Landings", value: "250+" },
      { label: "Crew Missions", value: "15+" },
      { label: "Starlink Satellites", value: "6,000+" },
    ],
    statsAr: [
      { label: "إطلاقات Falcon 9", value: "300+" },
      { label: "هبوطات المعززات", value: "250+" },
      { label: "المهمات المأهولة", value: "15+" },
      { label: "أقمار Starlink", value: "6,000+" },
    ],
  },
];

export default function Missions() {
  const { t, language } = useLanguage();
  const [selectedMission, setSelectedMission] = useState(missions[0]);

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
            <Satellite className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t("Space Missions", "البعثات الفضائية")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Journey through humanity's greatest space exploration achievements.",
              "رحلة عبر أعظم إنجازات البشرية في استكشاف الفضاء."
            )}
          </p>
        </motion.div>

        {/* Mission Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {missions.map((mission) => {
            const Icon = mission.icon;
            const isSelected = selectedMission.id === mission.id;
            return (
              <Button
                key={mission.id}
                variant={isSelected ? "default" : "outline"}
                onClick={() => setSelectedMission(mission)}
                className="gap-2"
              >
                <Icon className="w-4 h-4" />
                {language === "ar" ? mission.nameAr : mission.nameEn}
              </Button>
            );
          })}
        </div>

        {/* Mission Details */}
        <motion.div
          key={selectedMission.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                    <selectedMission.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">
                      {language === "ar" ? selectedMission.nameAr : selectedMission.nameEn}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={selectedMission.statusEn === "Active" ? "default" : "secondary"}>
                        {language === "ar" ? selectedMission.statusAr : selectedMission.statusEn}
                      </Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {language === "ar" ? selectedMission.yearsAr : selectedMission.yearsEn}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-lg mb-6">
                {language === "ar" ? selectedMission.summaryAr : selectedMission.summaryEn}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {(language === "ar" ? selectedMission.statsAr : selectedMission.statsEn).map((stat, index) => (
                  <div key={index} className="bg-muted/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Timeline */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  {t("Mission Timeline", "الجدول الزمني للمهمة")}
                </h3>
                <div className="space-y-3">
                  {(language === "ar" ? selectedMission.timelineAr : selectedMission.timelineEn).map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-16 text-sm font-mono text-primary shrink-0 pt-0.5">
                        {item.year}
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item.event}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
