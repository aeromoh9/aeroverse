import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { Flame, Gauge, Thermometer, Droplets, Wind, Rocket } from "lucide-react";

// Static rocket engine data (can be moved to database later)
const rocketEngines = [
  {
    id: 1,
    name: "Raptor",
    nameAr: "رابتور",
    thrust: 2300,
    specificImpulse: 363,
    chamberPressure: 330,
    fuelType: "Liquid Methane/LOX",
    fuelTypeAr: "ميثان سائل/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "SpaceX's staged combustion methane engine powering Starship.",
    descriptionAr:
      "محرك الميثان المتقدم من سبيس إكس المستخدم في ستارشيب.",
    image:
      "https://i.pinimg.com/1200x/09/55/c1/0955c13909dba3df5848f0df99f31a3b.jpg",
  },

  {
    id: 2,
    name: "RS-25",
    nameAr: "RS-25",
    thrust: 2279,
    specificImpulse: 452,
    chamberPressure: 206,
    fuelType: "Liquid Hydrogen/LOX",
    fuelTypeAr: "هيدروجين سائل/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "Main engine of the Space Shuttle, now used on NASA’s SLS.",
    descriptionAr:
      "المحرك الرئيسي لمكوك الفضاء، ويستخدم الآن في صاروخ SLS.",
    image:
      "https://images-assets.nasa.gov/image/SSC-20160520-s00359/SSC-20160520-s00359~orig.jpg",
  },

  {
    id: 3,
    name: "Merlin 1D",
    nameAr: "ميرلين 1D",
    thrust: 981,
    specificImpulse: 311,
    chamberPressure: 97,
    fuelType: "RP-1/LOX",
    fuelTypeAr: "الكيروسين RP-1/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "The engine powering Falcon 9 and Falcon Heavy.",
    descriptionAr:
      "المحرك المستخدم في فالكون 9 و فالكون هافي.",
    image:
      "https://i.pinimg.com/736x/c6/ae/8b/c6ae8b1a967a3fab0a27f6d89a9bb914.jpg",
  },

  {
    id: 4,
    name: "F-1",
    nameAr: "F-1",
    thrust: 6770,
    specificImpulse: 304,
    chamberPressure: 70,
    fuelType: "RP-1/LOX",
    fuelTypeAr: "الكيروسين RP-1/أكسجين سائل",
    coolingMethod: "Regenerative + Ablative",
    coolingMethodAr: "تبريد تجديدي + استئصالي",
    description:
      "The most powerful single-chamber liquid engine ever flown (Saturn V).",
    descriptionAr:
      "أقوى محرك وقود سائل أحادي الغرفة مستخدم في صاروخ ساتورن 5.",
    image:
      "https://images-assets.nasa.gov/image/6862832/6862832~orig.jpg",
  },

  {
    id: 5,
    name: "BE-4",
    nameAr: "BE-4",
    thrust: 2400,
    specificImpulse: 340,
    chamberPressure: 134,
    fuelType: "Liquid Methane/LOX",
    fuelTypeAr: "ميثان سائل/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "Blue Origin’s methane engine for New Glenn and Vulcan.",
    descriptionAr:
      "محرك Blue Origin المستخدم في صواريخ نيو جلين وفولكان.",
    image:
      "https://i.pinimg.com/736x/cc/85/a3/cc85a330903c33822e490c2fb96900de.jpg",
  },

  {
    id: 6,
    name: "RD-180",
    nameAr: "RD-180",
    thrust: 4152,
    specificImpulse: 338,
    chamberPressure: 267,
    fuelType: "RP-1/LOX",
    fuelTypeAr: "الكيروسين RP-1/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "Russian twin-chamber engine used on Atlas V.",
    descriptionAr:
      "محرك روسي بغرفتي احتراق كان يعمل على صاروخ أطلس 5.",
    image:
      "https://i.pinimg.com/736x/2c/a9/0e/2ca90e4b5d010041af07575e91bacbed.jpg",
  },

  {
    id: 7,
    name: "J-2",
    nameAr: "J-2",
    thrust: 1033,
    specificImpulse: 421,
    chamberPressure: 53,
    fuelType: "Liquid Hydrogen/LOX",
    fuelTypeAr: "هيدروجين سائل/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "Upper-stage engine for Saturn V and Saturn IB.",
    descriptionAr:
      "محرك المراحل العليا في صواريخ ساتورن 5 وساتورن IB.",
    image:
      "https://images-assets.nasa.gov/image/6757790/6757790~orig.jpg",
  },

  {
    id: 8,
    name: "RL-10",
    nameAr: "RL-10",
    thrust: 110,
    specificImpulse: 465,
    chamberPressure: 39,
    fuelType: "Liquid Hydrogen/LOX",
    fuelTypeAr: "هيدروجين سائل/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "One of the most reliable upper stage engines ever built.",
    descriptionAr:
      "أحد أكثر محركات المرحلة العليا موثوقية في التاريخ.",
    image:
      "https://images-assets.nasa.gov/image/05pd0034/05pd0034~orig.jpg",
  },

  {
    id: 9,
    name: "Vulcain 2",
    nameAr: "فولكين 2",
    thrust: 1359,
    specificImpulse: 434,
    chamberPressure: 116,
    fuelType: "Liquid Hydrogen/LOX",
    fuelTypeAr: "هيدروجين سائل/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "Main engine of the Ariane 5 rocket.",
    descriptionAr:
      "المحرك الرئيسي لصاروخ آريان 5.",
    image:
      "https://i.pinimg.com/1200x/51/67/86/5167868a54dfc7cf1af026a3703eb22d.jpg",
  },

  {
    id: 10,
    name: "NK-33",
    nameAr: "NK-33",
    thrust: 1680,
    specificImpulse: 331,
    chamberPressure: 148,
    fuelType: "RP-1/LOX",
    fuelTypeAr: "الكيروسين RP-1/أكسجين سائل",
    coolingMethod: "Regenerative",
    coolingMethodAr: "تبريد تجديدي",
    description:
      "Soviet engine originally developed for the N-1 moon rocket.",
    descriptionAr:
      "محرك سوفيتي طُوّر لصاروخ N-1 القمري.",
    image:
      "https://i.pinimg.com/736x/be/6b/be/be6bbe6e7180ab9c8ebeceff1dea4797.jpg",
  },

];

export default function RocketEngines() {
  const { t, language } = useLanguage();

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
            <Flame className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t("Rocket Engines Database", "قاعدة بيانات محركات الصواريخ")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Explore detailed specifications of the world's most powerful and innovative rocket engines.",
              "استكشف المواصفات التفصيلية لأقوى محركات الصواريخ وأكثرها ابتكاراً في العالم."
            )}
          </p>
        </motion.div>

        {/* Engine Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rocketEngines.map((engine, index) => (
            <motion.div
              key={engine.id}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                <div className="w-full aspect-[4/3] overflow-hidden rounded-lg">
  <img
    src={engine.image}
    alt={engine.name}
    className="w-full h-full object-cover"
  />
</div>



                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">
                        {language === "ar" ? engine.nameAr : engine.name}
                      </CardTitle>
                      <CardDescription className="mt-2">
                        {language === "ar" ? engine.descriptionAr : engine.description}
                      </CardDescription>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Rocket className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Specifications */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="text-xs text-muted-foreground">
                          {t("Thrust", "الدفع")}
                        </div>
                        <div className="font-semibold">{engine.thrust} kN</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Flame className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="text-xs text-muted-foreground">
                          {t("Isp", "النبضة النوعية")}
                        </div>
                        <div className="font-semibold">{engine.specificImpulse}s</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="text-xs text-muted-foreground">
                          {t("Pressure", "الضغط")}
                        </div>
                        <div className="font-semibold">{engine.chamberPressure} bar</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wind className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="text-xs text-muted-foreground">
                          {t("Cooling", "التبريد")}
                        </div>
                        <div className="font-semibold text-xs">
                          {language === "ar" ? engine.coolingMethodAr : engine.coolingMethod}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Fuel Type Badge */}
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-muted-foreground" />
                    <Badge variant="secondary">
                      {language === "ar" ? engine.fuelTypeAr : engine.fuelType}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
