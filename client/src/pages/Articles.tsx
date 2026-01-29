import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/contexts/LanguageContext";
import { FileText, Clock, ArrowRight, X, Rocket, Flame, Gauge, Wind } from "lucide-react";

const articles = [
  {
    id: 1,
    slug: "what-is-delta-v",
    icon: Gauge,
    titleEn: "What is Delta-V?",
    titleAr: "ما هو دلتا-في؟",
    excerptEn: "Understanding the fundamental concept that determines how far a spacecraft can travel.",
    excerptAr: "فهم المفهوم الأساسي الذي يحدد مدى بُعد المركبة الفضائية.",
    readTimeEn: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    contentEn: `
## What is Delta-V?

Delta-V (Δv) is one of the most important concepts in astronautics. It represents the total change in velocity that a spacecraft can achieve through its propulsion system.

### Why Does It Matter?

Think of delta-V as your spacecraft's "budget" for movement. Every maneuver in space—whether it's escaping Earth's gravity, transferring to another orbit, or landing on the Moon—requires a specific amount of delta-V.

### The Rocket Equation

Delta-V is calculated using the Tsiolkovsky rocket equation:

**Δv = Isp × g₀ × ln(m₀/mf)**

Where:
- **Isp** = Specific impulse (engine efficiency)
- **g₀** = Standard gravity (9.81 m/s²)
- **m₀** = Initial mass (with fuel)
- **mf** = Final mass (without fuel)

### Real-World Examples

| Maneuver | Delta-V Required |
|----------|-----------------|
| Low Earth Orbit | ~9,400 m/s |
| Moon Transfer | ~3,200 m/s |
| Mars Transfer | ~4,300 m/s |
| Landing on Moon | ~1,800 m/s |

### The Tyranny of the Rocket Equation

The logarithmic nature of the rocket equation means that adding more fuel gives diminishing returns. This is why rockets are mostly fuel—the Falcon 9, for example, is about 96% propellant by mass.

Understanding delta-V is essential for mission planning, as it determines whether a spacecraft can complete its intended journey.
    `,
    contentAr: `
## ما هو دلتا-في؟

دلتا-في (Δv) هو أحد أهم المفاهيم في علم الملاحة الفضائية. يمثل إجمالي التغير في السرعة الذي يمكن للمركبة الفضائية تحقيقه من خلال نظام الدفع الخاص بها.

### لماذا هو مهم؟

فكر في دلتا-في على أنه "ميزانية" مركبتك الفضائية للحركة. كل مناورة في الفضاء—سواء كانت الإفلات من جاذبية الأرض، أو الانتقال إلى مدار آخر، أو الهبوط على القمر—تتطلب كمية محددة من دلتا-في.

### معادلة الصاروخ

يُحسب دلتا-في باستخدام معادلة تسيولكوفسكي للصواريخ:

**Δv = Isp × g₀ × ln(m₀/mf)**

حيث:
- **Isp** = النبضة النوعية (كفاءة المحرك)
- **g₀** = الجاذبية القياسية (9.81 م/ث²)
- **m₀** = الكتلة الابتدائية (مع الوقود)
- **mf** = الكتلة النهائية (بدون الوقود)

### أمثلة واقعية

| المناورة | دلتا-في المطلوب |
|----------|-----------------|
| المدار الأرضي المنخفض | ~9,400 م/ث |
| نقل إلى القمر | ~3,200 م/ث |
| نقل إلى المريخ | ~4,300 م/ث |
| الهبوط على القمر | ~1,800 م/ث |

### طغيان معادلة الصاروخ

الطبيعة اللوغاريتمية لمعادلة الصاروخ تعني أن إضافة المزيد من الوقود تعطي عوائد متناقصة. لهذا السبب الصواريخ معظمها وقود—Falcon 9، على سبيل المثال، حوالي 96% وقود من حيث الكتلة.

فهم دلتا-في ضروري لتخطيط المهمات، لأنه يحدد ما إذا كانت المركبة الفضائية يمكنها إكمال رحلتها المقصودة.
    `,
  },
  {
    id: 2,
    slug: "why-rockets-use-staging",
    icon: Rocket,
    titleEn: "Why Rockets Use Staging",
    titleAr: "لماذا تستخدم الصواريخ المراحل",
    excerptEn: "Discover why dropping parts of a rocket during flight is the key to reaching space.",
    excerptAr: "اكتشف لماذا إسقاط أجزاء من الصاروخ أثناء الطيران هو المفتاح للوصول إلى الفضاء.",
    readTimeEn: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    contentEn: `
## Why Rockets Use Staging

If you've ever watched a rocket launch, you've seen stages separate and fall away. But why do rockets do this? The answer lies in the physics of the rocket equation.

### The Problem with Single-Stage Rockets

A single-stage-to-orbit (SSTO) rocket must carry all its structure, engines, and fuel from launch to orbit. The problem is that empty fuel tanks and extra engines become dead weight once the fuel is used.

### The Staging Solution

By dropping empty stages during flight, a rocket can:
1. **Reduce mass** - Less mass means less fuel needed
2. **Optimize engines** - Different stages can use engines optimized for different altitudes
3. **Increase payload** - More of the rocket's capability goes to useful cargo

### How Much Does Staging Help?

Consider a rocket that needs 9,000 m/s of delta-V to reach orbit:

| Configuration | Payload Fraction |
|---------------|-----------------|
| Single Stage | ~1-2% |
| Two Stages | ~3-4% |
| Three Stages | ~4-5% |

### Types of Staging

**Serial Staging**: Stages stacked vertically, firing one after another (Saturn V, Falcon 9)

**Parallel Staging**: Boosters attached to the sides, firing simultaneously (Space Shuttle, Delta IV Heavy)

### The Reusability Revolution

SpaceX has shown that first stages can be recovered and reused, combining the benefits of staging with cost savings. The Falcon 9 first stage has landed over 250 times!

Staging remains essential for reaching orbit efficiently, even as we develop new technologies.
    `,
    contentAr: `
## لماذا تستخدم الصواريخ المراحل

إذا شاهدت إطلاق صاروخ من قبل، فقد رأيت المراحل تنفصل وتسقط. لكن لماذا تفعل الصواريخ هذا؟ الإجابة تكمن في فيزياء معادلة الصاروخ.

### مشكلة الصواريخ أحادية المرحلة

يجب على الصاروخ أحادي المرحلة إلى المدار (SSTO) حمل كل هيكله ومحركاته ووقوده من الإطلاق إلى المدار. المشكلة هي أن خزانات الوقود الفارغة والمحركات الإضافية تصبح وزناً ميتاً بمجرد استخدام الوقود.

### حل المراحل

بإسقاط المراحل الفارغة أثناء الطيران، يمكن للصاروخ:
1. **تقليل الكتلة** - كتلة أقل تعني وقود أقل مطلوب
2. **تحسين المحركات** - يمكن للمراحل المختلفة استخدام محركات محسنة لارتفاعات مختلفة
3. **زيادة الحمولة** - المزيد من قدرة الصاروخ تذهب للحمولة المفيدة

### كم تساعد المراحل؟

فكر في صاروخ يحتاج 9,000 م/ث من دلتا-في للوصول إلى المدار:

| التكوين | نسبة الحمولة |
|---------|-------------|
| مرحلة واحدة | ~1-2% |
| مرحلتان | ~3-4% |
| ثلاث مراحل | ~4-5% |

### أنواع المراحل

**المراحل التسلسلية**: مراحل مكدسة عمودياً، تشتعل واحدة تلو الأخرى (Saturn V، Falcon 9)

**المراحل المتوازية**: معززات مرفقة بالجوانب، تشتعل في وقت واحد (مكوك الفضاء، Delta IV Heavy)

### ثورة إعادة الاستخدام

أظهرت SpaceX أنه يمكن استرداد المراحل الأولى وإعادة استخدامها، مما يجمع بين فوائد المراحل وتوفير التكاليف. هبطت المرحلة الأولى من Falcon 9 أكثر من 250 مرة!

تظل المراحل ضرورية للوصول إلى المدار بكفاءة، حتى مع تطوير تقنيات جديدة.
    `,
  },
  {
    id: 3,
    slug: "escape-velocity-explained",
    icon: Gauge,
    titleEn: "Escape Velocity Explained",
    titleAr: "شرح سرعة الإفلات",
    excerptEn: "Learn about the speed needed to break free from a planet's gravitational pull.",
    excerptAr: "تعرف على السرعة اللازمة للتحرر من جاذبية كوكب ما.",
    readTimeEn: "4 min read",
    readTimeAr: "4 دقائق قراءة",
    contentEn: `
## Escape Velocity Explained

Escape velocity is the minimum speed an object needs to break free from a celestial body's gravitational field without any additional propulsion.

### The Formula

**Ve = √(2GM/r)**

Where:
- **G** = Gravitational constant
- **M** = Mass of the celestial body
- **r** = Distance from the center

### Escape Velocities in Our Solar System

| Body | Escape Velocity |
|------|----------------|
| Earth | 11.2 km/s |
| Moon | 2.4 km/s |
| Mars | 5.0 km/s |
| Jupiter | 59.5 km/s |
| Sun | 617.5 km/s |

### Common Misconceptions

**Myth**: You need to reach escape velocity to go to space.
**Reality**: Orbital velocity (~7.8 km/s for Earth) is enough for orbit. Escape velocity is only needed to leave Earth's gravitational influence entirely.

**Myth**: Escape velocity is a speed limit.
**Reality**: You can escape at any speed if you have continuous thrust. Escape velocity is the initial speed needed for a ballistic (unpowered) escape.

### Why It Matters

Understanding escape velocity helps us:
- Design missions to other planets
- Calculate fuel requirements
- Understand why some moons can't hold atmospheres

The Moon's low escape velocity (2.4 km/s) means gas molecules can easily escape, which is why it has no atmosphere.
    `,
    contentAr: `
## شرح سرعة الإفلات

سرعة الإفلات هي الحد الأدنى للسرعة التي يحتاجها جسم ما للتحرر من مجال جاذبية جرم سماوي دون أي دفع إضافي.

### الصيغة

**Ve = √(2GM/r)**

حيث:
- **G** = ثابت الجاذبية
- **M** = كتلة الجرم السماوي
- **r** = المسافة من المركز

### سرعات الإفلات في نظامنا الشمسي

| الجرم | سرعة الإفلات |
|-------|-------------|
| الأرض | 11.2 كم/ث |
| القمر | 2.4 كم/ث |
| المريخ | 5.0 كم/ث |
| المشتري | 59.5 كم/ث |
| الشمس | 617.5 كم/ث |

### المفاهيم الخاطئة الشائعة

**الخرافة**: تحتاج للوصول إلى سرعة الإفلات للذهاب إلى الفضاء.
**الحقيقة**: السرعة المدارية (~7.8 كم/ث للأرض) كافية للمدار. سرعة الإفلات مطلوبة فقط لمغادرة تأثير جاذبية الأرض بالكامل.

**الخرافة**: سرعة الإفلات هي حد أقصى للسرعة.
**الحقيقة**: يمكنك الإفلات بأي سرعة إذا كان لديك دفع مستمر. سرعة الإفلات هي السرعة الابتدائية المطلوبة للإفلات الباليستي (غير المدفوع).

### لماذا هي مهمة

فهم سرعة الإفلات يساعدنا على:
- تصميم مهمات إلى كواكب أخرى
- حساب متطلبات الوقود
- فهم لماذا بعض الأقمار لا تستطيع الاحتفاظ بالغلاف الجوي

سرعة إفلات القمر المنخفضة (2.4 كم/ث) تعني أن جزيئات الغاز يمكنها الهروب بسهولة، وهذا هو سبب عدم وجود غلاف جوي له.
    `,
  },
  {
    id: 4,
    slug: "how-rocket-nozzles-work",
    icon: Wind,
    titleEn: "How Rocket Nozzles Work",
    titleAr: "كيف تعمل فوهات الصواريخ",
    excerptEn: "The engineering marvel that converts hot gas into thrust.",
    excerptAr: "الأعجوبة الهندسية التي تحول الغاز الساخن إلى دفع.",
    readTimeEn: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    contentEn: `
## How Rocket Nozzles Work

The rocket nozzle is one of the most critical components of any rocket engine. It's responsible for converting the thermal energy of hot combustion gases into kinetic energy—thrust.

### The Converging-Diverging Design

Most rocket nozzles use a "de Laval" or converging-diverging design:

1. **Converging Section**: Gas accelerates as the nozzle narrows
2. **Throat**: The narrowest point where gas reaches Mach 1 (speed of sound)
3. **Diverging Section**: Gas continues to accelerate supersonically

### Why This Shape?

The physics of compressible flow dictates that:
- Subsonic flow accelerates when the area decreases
- Supersonic flow accelerates when the area increases

The throat creates a "choke point" that enables supersonic expansion in the diverging section.

### Nozzle Expansion Ratio

The ratio of the exit area to the throat area is crucial:

| Altitude | Optimal Expansion |
|----------|------------------|
| Sea Level | Lower ratio (~15:1) |
| Vacuum | Higher ratio (~80:1) |

This is why some engines have different nozzles for different stages—sea-level engines need smaller nozzles to match atmospheric pressure.

### Cooling Challenges

Nozzle temperatures can exceed 3,000°C. Engineers use:
- **Regenerative cooling**: Fuel flows through channels in the nozzle wall
- **Film cooling**: A thin layer of cooler gas protects the wall
- **Ablative materials**: The nozzle slowly burns away, carrying heat with it

The nozzle is truly where rocket science meets rocket engineering.
    `,
    contentAr: `
## كيف تعمل فوهات الصواريخ

فوهة الصاروخ هي أحد أهم مكونات أي محرك صاروخي. إنها مسؤولة عن تحويل الطاقة الحرارية لغازات الاحتراق الساخنة إلى طاقة حركية—الدفع.

### التصميم المتقارب-المتباعد

معظم فوهات الصواريخ تستخدم تصميم "دي لافال" أو المتقارب-المتباعد:

1. **القسم المتقارب**: يتسارع الغاز مع تضييق الفوهة
2. **الحلق**: أضيق نقطة حيث يصل الغاز إلى ماخ 1 (سرعة الصوت)
3. **القسم المتباعد**: يستمر الغاز في التسارع فوق الصوتي

### لماذا هذا الشكل؟

فيزياء التدفق القابل للانضغاط تحدد أن:
- التدفق دون الصوتي يتسارع عندما تنخفض المساحة
- التدفق فوق الصوتي يتسارع عندما تزداد المساحة

يخلق الحلق "نقطة اختناق" تمكن التمدد فوق الصوتي في القسم المتباعد.

### نسبة توسع الفوهة

نسبة مساحة المخرج إلى مساحة الحلق حاسمة:

| الارتفاع | التوسع الأمثل |
|----------|--------------|
| مستوى سطح البحر | نسبة أقل (~15:1) |
| الفراغ | نسبة أعلى (~80:1) |

هذا هو سبب امتلاك بعض المحركات فوهات مختلفة لمراحل مختلفة—محركات مستوى سطح البحر تحتاج فوهات أصغر لمطابقة الضغط الجوي.

### تحديات التبريد

يمكن أن تتجاوز درجات حرارة الفوهة 3,000 درجة مئوية. يستخدم المهندسون:
- **التبريد التجديدي**: يتدفق الوقود عبر قنوات في جدار الفوهة
- **تبريد الغشاء**: طبقة رقيقة من الغاز الأبرد تحمي الجدار
- **المواد الاستئصالية**: تحترق الفوهة ببطء، حاملة الحرارة معها

الفوهة هي حقاً حيث يلتقي علم الصواريخ بهندسة الصواريخ.
    `,
  },
  {
    id: 5,
    slug: "types-of-propulsion",
    icon: Flame,
    titleEn: "Types of Rocket Propulsion",
    titleAr: "أنواع دفع الصواريخ",
    excerptEn: "From chemical rockets to ion drives: exploring the ways we move through space.",
    excerptAr: "من الصواريخ الكيميائية إلى المحركات الأيونية: استكشاف طرق التحرك في الفضاء.",
    readTimeEn: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    contentEn: `
## Types of Rocket Propulsion

Not all rocket engines work the same way. Let's explore the different propulsion technologies used in space exploration.

### Chemical Propulsion

The most common type, using chemical reactions to produce hot gas.

**Liquid Rockets**
- Fuel and oxidizer stored separately
- Can be throttled and restarted
- Examples: Merlin, RS-25, Raptor

**Solid Rockets**
- Fuel and oxidizer pre-mixed
- Simple and reliable
- Cannot be shut down once ignited
- Examples: Space Shuttle SRBs, missile boosters

**Hybrid Rockets**
- Solid fuel with liquid oxidizer
- Safer than solid, simpler than liquid
- Growing in popularity for small launchers

### Electric Propulsion

Uses electricity to accelerate propellant, offering much higher efficiency.

**Ion Engines**
- Ionizes propellant and accelerates with electric fields
- Very high Isp (3,000-10,000 s) but low thrust
- Used on: Dawn, Starlink satellites

**Hall Thrusters**
- Similar to ion engines but different acceleration method
- Good balance of thrust and efficiency
- Used on: Starlink, many commercial satellites

### Advanced Concepts

**Nuclear Thermal**
- Uses nuclear reactor to heat propellant
- 2x efficiency of chemical rockets
- Being developed for Mars missions

**Solar Sails**
- Uses sunlight pressure for propulsion
- No propellant needed
- Very slow but unlimited range

| Type | Isp (s) | Thrust | Best For |
|------|---------|--------|----------|
| Chemical | 300-450 | High | Launch, landing |
| Ion | 3,000+ | Very low | Deep space |
| Nuclear | 800-1000 | Medium | Mars transit |

The future of space exploration will likely use a combination of these technologies.
    `,
    contentAr: `
## أنواع دفع الصواريخ

ليست كل محركات الصواريخ تعمل بنفس الطريقة. دعنا نستكشف تقنيات الدفع المختلفة المستخدمة في استكشاف الفضاء.

### الدفع الكيميائي

النوع الأكثر شيوعاً، يستخدم التفاعلات الكيميائية لإنتاج غاز ساخن.

**الصواريخ السائلة**
- الوقود والمؤكسد مخزنان بشكل منفصل
- يمكن التحكم في الدفع وإعادة التشغيل
- أمثلة: Merlin، RS-25، Raptor

**الصواريخ الصلبة**
- الوقود والمؤكسد ممزوجان مسبقاً
- بسيطة وموثوقة
- لا يمكن إيقافها بمجرد الاشتعال
- أمثلة: معززات مكوك الفضاء، معززات الصواريخ

**الصواريخ الهجينة**
- وقود صلب مع مؤكسد سائل
- أكثر أماناً من الصلب، أبسط من السائل
- تزداد شعبيتها للمركبات الصغيرة

### الدفع الكهربائي

يستخدم الكهرباء لتسريع الوقود، مما يوفر كفاءة أعلى بكثير.

**المحركات الأيونية**
- تؤين الوقود وتسرعه بالمجالات الكهربائية
- نبضة نوعية عالية جداً (3,000-10,000 ث) لكن دفع منخفض
- تُستخدم في: Dawn، أقمار Starlink

**محركات هول**
- مشابهة للمحركات الأيونية لكن بطريقة تسريع مختلفة
- توازن جيد بين الدفع والكفاءة
- تُستخدم في: Starlink، العديد من الأقمار التجارية

### المفاهيم المتقدمة

**النووي الحراري**
- يستخدم مفاعل نووي لتسخين الوقود
- ضعف كفاءة الصواريخ الكيميائية
- قيد التطوير لمهمات المريخ

**الأشرعة الشمسية**
- تستخدم ضغط ضوء الشمس للدفع
- لا حاجة للوقود
- بطيئة جداً لكن مدى غير محدود

| النوع | النبضة النوعية (ث) | الدفع | الأفضل لـ |
|-------|-------------------|-------|----------|
| كيميائي | 300-450 | عالي | الإطلاق، الهبوط |
| أيوني | 3,000+ | منخفض جداً | الفضاء العميق |
| نووي | 800-1000 | متوسط | عبور المريخ |

مستقبل استكشاف الفضاء سيستخدم على الأرجح مزيجاً من هذه التقنيات.
    `,
  },
];

export default function Articles() {
  const { t, language } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);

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
            <FileText className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t("Space Articles", "مقالات الفضاء")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "In-depth articles explaining key concepts in aerospace engineering.",
              "مقالات متعمقة تشرح المفاهيم الرئيسية في هندسة الفضاء."
            )}
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => {
            const Icon = article.icon;
            return (
              <motion.div
                key={article.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className="h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 cursor-pointer group"
                  onClick={() => setSelectedArticle(article)}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {language === "ar" ? article.titleAr : article.titleEn}
                        </CardTitle>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <Clock className="w-4 h-4" />
                          {language === "ar" ? article.readTimeAr : article.readTimeEn}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">
                      {language === "ar" ? article.excerptAr : article.excerptEn}
                    </p>
                    <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      {t("Read article", "اقرأ المقال")}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Article Dialog */}
        <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh]">
            {selectedArticle && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <selectedArticle.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <DialogTitle className="text-xl">
                        {language === "ar" ? selectedArticle.titleAr : selectedArticle.titleEn}
                      </DialogTitle>
                      <DialogDescription className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {language === "ar" ? selectedArticle.readTimeAr : selectedArticle.readTimeEn}
                      </DialogDescription>
                    </div>
                  </div>
                </DialogHeader>
                <ScrollArea className="max-h-[60vh] pr-4">
                  <div className="prose prose-invert prose-sm max-w-none">
                    <div
                      className="whitespace-pre-wrap text-muted-foreground leading-relaxed"
                      style={{ direction: language === "ar" ? "rtl" : "ltr" }}
                    >
                      {language === "ar" ? selectedArticle.contentAr : selectedArticle.contentEn}
                    </div>
                  </div>
                </ScrollArea>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
