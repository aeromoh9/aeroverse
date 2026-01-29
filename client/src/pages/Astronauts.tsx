import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Users,
  GraduationCap,
  Dumbbell,
  Clock,
  Brain,
  Heart,
  Rocket,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Star,
} from "lucide-react";

const requirements = [
  {
    icon: GraduationCap,
    titleEn: "Education",
    titleAr: "التعليم",
    descEn: "Master's degree in STEM field (Science, Technology, Engineering, or Mathematics) from an accredited institution.",
    descAr: "درجة الماجستير في مجال العلوم والتكنولوجيا والهندسة والرياضيات من مؤسسة معتمدة.",
  },
  {
    icon: Clock,
    titleEn: "Experience",
    titleAr: "الخبرة",
    descEn: "At least 2 years of related professional experience, or 1,000 hours of pilot-in-command time in jet aircraft.",
    descAr: "خبرة مهنية ذات صلة لا تقل عن سنتين، أو 1000 ساعة طيران كقائد طائرة نفاثة.",
  },
  {
    icon: Heart,
    titleEn: "Physical Fitness",
    titleAr: "اللياقة البدنية",
    descEn: "Pass NASA's long-duration astronaut physical. Must have 20/20 vision (correctable) and blood pressure within limits.",
    descAr: "اجتياز الفحص البدني لرواد الفضاء طويل المدى. يجب أن تكون الرؤية 20/20 (قابلة للتصحيح) وضغط الدم ضمن الحدود.",
  },
  {
    icon: Brain,
    titleEn: "Psychological",
    titleAr: "النفسية",
    descEn: "Demonstrate ability to work effectively in a team, handle stress, and maintain composure in challenging situations.",
    descAr: "إظهار القدرة على العمل بفعالية ضمن فريق، والتعامل مع الضغط، والحفاظ على الهدوء في المواقف الصعبة.",
  },
];

const trainingPhases = [
  {
    phase: 1,
    titleEn: "Basic Training",
    titleAr: "التدريب الأساسي",
    durationEn: "2 years",
    durationAr: "سنتان",
    itemsEn: [
      "ISS systems and operations",
      "Spacewalk (EVA) training",
      "Robotics arm operation",
      "Russian language classes",
      "Aircraft flight training",
      "Survival training",
    ],
    itemsAr: [
      "أنظمة وعمليات محطة الفضاء الدولية",
      "تدريب السير في الفضاء (EVA)",
      "تشغيل الذراع الروبوتية",
      "دروس اللغة الروسية",
      "تدريب الطيران",
      "تدريب البقاء على قيد الحياة",
    ],
  },
  {
    phase: 2,
    titleEn: "Advanced Training",
    titleAr: "التدريب المتقدم",
    durationEn: "1-2 years",
    durationAr: "1-2 سنة",
    itemsEn: [
      "Mission-specific training",
      "Payload operations",
      "Science experiment procedures",
      "Emergency scenarios",
      "Team coordination exercises",
      "Neutral buoyancy lab (underwater EVA)",
    ],
    itemsAr: [
      "تدريب خاص بالمهمة",
      "عمليات الحمولة",
      "إجراءات التجارب العلمية",
      "سيناريوهات الطوارئ",
      "تمارين تنسيق الفريق",
      "مختبر الطفو المحايد (EVA تحت الماء)",
    ],
  },
  {
    phase: 3,
    titleEn: "Pre-Flight Training",
    titleAr: "تدريب ما قبل الرحلة",
    durationEn: "6 months",
    durationAr: "6 أشهر",
    itemsEn: [
      "Spacecraft familiarization",
      "Launch and re-entry simulations",
      "Final crew coordination",
      "Medical preparations",
      "Quarantine procedures",
      "Final mission briefings",
    ],
    itemsAr: [
      "التعرف على المركبة الفضائية",
      "محاكاة الإطلاق والعودة",
      "التنسيق النهائي للطاقم",
      "الاستعدادات الطبية",
      "إجراءات الحجر الصحي",
      "الإحاطات النهائية للمهمة",
    ],
  },
];

const dailyRoutine = [
  { timeEn: "6:00 AM", timeAr: "6:00 صباحاً", activityEn: "Wake up, hygiene", activityAr: "الاستيقاظ، النظافة" },
  { timeEn: "6:30 AM", timeAr: "6:30 صباحاً", activityEn: "Breakfast", activityAr: "الإفطار" },
  { timeEn: "7:30 AM", timeAr: "7:30 صباحاً", activityEn: "Daily planning conference", activityAr: "مؤتمر التخطيط اليومي" },
  { timeEn: "8:00 AM", timeAr: "8:00 صباحاً", activityEn: "Work period 1 (experiments, maintenance)", activityAr: "فترة العمل 1 (التجارب، الصيانة)" },
  { timeEn: "12:00 PM", timeAr: "12:00 ظهراً", activityEn: "Lunch", activityAr: "الغداء" },
  { timeEn: "1:00 PM", timeAr: "1:00 مساءً", activityEn: "Work period 2", activityAr: "فترة العمل 2" },
  { timeEn: "2:30 PM", timeAr: "2:30 مساءً", activityEn: "Exercise (2 hours mandatory)", activityAr: "التمارين (ساعتان إلزامية)" },
  { timeEn: "4:30 PM", timeAr: "4:30 مساءً", activityEn: "Work period 3", activityAr: "فترة العمل 3" },
  { timeEn: "6:00 PM", timeAr: "6:00 مساءً", activityEn: "Evening planning conference", activityAr: "مؤتمر التخطيط المسائي" },
  { timeEn: "7:00 PM", timeAr: "7:00 مساءً", activityEn: "Dinner", activityAr: "العشاء" },
  { timeEn: "8:00 PM", timeAr: "8:00 مساءً", activityEn: "Free time, communication with family", activityAr: "وقت حر، التواصل مع العائلة" },
  { timeEn: "9:30 PM", timeAr: "9:30 مساءً", activityEn: "Sleep preparation", activityAr: "التحضير للنوم" },
];

const skills = [
  { nameEn: "Problem Solving", nameAr: "حل المشكلات", level: 95 },
  { nameEn: "Teamwork", nameAr: "العمل الجماعي", level: 90 },
  { nameEn: "Physical Endurance", nameAr: "التحمل البدني", level: 85 },
  { nameEn: "Technical Knowledge", nameAr: "المعرفة التقنية", level: 90 },
  { nameEn: "Communication", nameAr: "التواصل", level: 85 },
  { nameEn: "Stress Management", nameAr: "إدارة الضغط", level: 95 },
  { nameEn: "Adaptability", nameAr: "القدرة على التكيف", level: 90 },
  { nameEn: "Leadership", nameAr: "القيادة", level: 80 },
];

const quizQuestions = [
  {
    questionEn: "How do you handle confined spaces?",
    questionAr: "كيف تتعامل مع الأماكن الضيقة؟",
    optionsEn: ["I love them!", "I'm okay with them", "They make me uncomfortable", "I can't stand them"],
    optionsAr: ["أحبها!", "أنا بخير معها", "تجعلني غير مرتاح", "لا أستطيع تحملها"],
    scores: [3, 2, 1, 0],
  },
  {
    questionEn: "How well do you work in teams?",
    questionAr: "ما مدى جودة عملك ضمن فريق؟",
    optionsEn: ["I thrive in teams", "I work well with others", "I prefer working alone", "Teams frustrate me"],
    optionsAr: ["أزدهر في الفرق", "أعمل جيداً مع الآخرين", "أفضل العمل بمفردي", "الفرق تحبطني"],
    scores: [3, 2, 1, 0],
  },
  {
    questionEn: "How do you react to stressful situations?",
    questionAr: "كيف تتفاعل مع المواقف المجهدة؟",
    optionsEn: ["I stay calm and focused", "I manage, but feel stressed", "I get anxious", "I panic"],
    optionsAr: ["أبقى هادئاً ومركزاً", "أتدبر الأمر، لكن أشعر بالتوتر", "أصاب بالقلق", "أصاب بالذعر"],
    scores: [3, 2, 1, 0],
  },
  {
    questionEn: "How is your physical fitness?",
    questionAr: "كيف هي لياقتك البدنية؟",
    optionsEn: ["Excellent, I exercise daily", "Good, I exercise regularly", "Average", "I rarely exercise"],
    optionsAr: ["ممتازة، أتمرن يومياً", "جيدة، أتمرن بانتظام", "متوسطة", "نادراً ما أتمرن"],
    scores: [3, 2, 1, 0],
  },
  {
    questionEn: "How do you feel about being away from family for months?",
    questionAr: "كيف تشعر حيال البعد عن العائلة لأشهر؟",
    optionsEn: ["I can handle it well", "It would be hard but manageable", "It would be very difficult", "I couldn't do it"],
    optionsAr: ["أستطيع التعامل معه جيداً", "سيكون صعباً لكن يمكن التعامل معه", "سيكون صعباً جداً", "لا أستطيع فعل ذلك"],
    scores: [3, 2, 1, 0],
  },
];

function AstronautQuiz() {
  const { t, language } = useLanguage();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selectedAnswer !== "") {
      const answerIndex = parseInt(selectedAnswer);
      const newAnswers = [...answers, quizQuestions[currentQuestion].scores[answerIndex]];
      setAnswers(newAnswers);
      setSelectedAnswer("");

      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer("");
    setShowResult(false);
  };

  const totalScore = answers.reduce((sum, score) => sum + score, 0);
  const maxScore = quizQuestions.length * 3;
  const percentage = (totalScore / maxScore) * 100;

  const getResultMessage = () => {
    if (percentage >= 80) {
      return {
        titleEn: "Excellent! You have astronaut potential!",
        titleAr: "ممتاز! لديك إمكانات رائد فضاء!",
        descEn: "Your personality traits align well with what space agencies look for in astronaut candidates.",
        descAr: "سماتك الشخصية تتوافق جيداً مع ما تبحث عنه وكالات الفضاء في مرشحي رواد الفضاء.",
        color: "text-green-500",
      };
    } else if (percentage >= 60) {
      return {
        titleEn: "Good potential with room for growth",
        titleAr: "إمكانات جيدة مع مجال للنمو",
        descEn: "You have many qualities suited for space, but some areas could use development.",
        descAr: "لديك العديد من الصفات المناسبة للفضاء، لكن بعض المجالات تحتاج إلى تطوير.",
        color: "text-yellow-500",
      };
    } else {
      return {
        titleEn: "Space might not be your calling",
        titleAr: "قد لا يكون الفضاء هو دعوتك",
        descEn: "That's okay! There are many ways to contribute to space exploration from Earth.",
        descAr: "لا بأس! هناك العديد من الطرق للمساهمة في استكشاف الفضاء من الأرض.",
        color: "text-orange-500",
      };
    }
  };

  if (showResult) {
    const result = getResultMessage();
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-primary" />
            {t("Quiz Results", "نتائج الاختبار")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className={`text-5xl font-bold mb-2 ${result.color}`}>
              {Math.round(percentage)}%
            </div>
            <div className="text-xl font-semibold mb-2">
              {language === "ar" ? result.titleAr : result.titleEn}
            </div>
            <p className="text-muted-foreground">
              {language === "ar" ? result.descAr : result.descEn}
            </p>
          </div>
          <Progress value={percentage} className="h-3" />
          <Button onClick={resetQuiz} className="w-full gap-2">
            <RotateCcw className="w-4 h-4" />
            {t("Take Quiz Again", "أعد الاختبار")}
          </Button>
        </CardContent>
      </Card>
    );
  }

  const question = quizQuestions[currentQuestion];
  const options = language === "ar" ? question.optionsAr : question.optionsEn;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary">
            {t(`Question ${currentQuestion + 1}/${quizQuestions.length}`, `السؤال ${currentQuestion + 1}/${quizQuestions.length}`)}
          </Badge>
        </div>
        <CardTitle className="text-lg">
          {language === "ar" ? question.questionAr : question.questionEn}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
          {options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2 rtl:space-x-reverse">
              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`} className="cursor-pointer flex-1">
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>
        <Button
          onClick={handleNext}
          disabled={selectedAnswer === ""}
          className="w-full"
        >
          {currentQuestion < quizQuestions.length - 1
            ? t("Next Question", "السؤال التالي")
            : t("See Results", "شاهد النتائج")}
        </Button>
        <Progress value={((currentQuestion + 1) / quizQuestions.length) * 100} className="h-2" />
      </CardContent>
    </Card>
  );
}

export default function Astronauts() {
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
            <Users className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t("Become an Astronaut", "كن رائد فضاء")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Discover what it takes to join the elite group of humans who have traveled to space.",
              "اكتشف ما يتطلبه الأمر للانضمام إلى مجموعة النخبة من البشر الذين سافروا إلى الفضاء."
            )}
          </p>
        </motion.div>

        <Tabs defaultValue="requirements" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8">
            <TabsTrigger value="requirements">{t("Requirements", "المتطلبات")}</TabsTrigger>
            <TabsTrigger value="training">{t("Training", "التدريب")}</TabsTrigger>
            <TabsTrigger value="routine">{t("Daily Routine", "الروتين اليومي")}</TabsTrigger>
            <TabsTrigger value="skills">{t("Skills", "المهارات")}</TabsTrigger>
            <TabsTrigger value="quiz">{t("Quiz", "اختبار")}</TabsTrigger>
          </TabsList>

          {/* Requirements Tab */}
          <TabsContent value="requirements">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {requirements.map((req, index) => {
                const Icon = req.icon;
                return (
                  <motion.div
                    key={req.titleEn}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <CardTitle>{language === "ar" ? req.titleAr : req.titleEn}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">
                          {language === "ar" ? req.descAr : req.descEn}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          {/* Training Tab */}
          <TabsContent value="training">
            <div className="space-y-6">
              {trainingPhases.map((phase, index) => (
                <motion.div
                  key={phase.phase}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                            {phase.phase}
                          </div>
                          <div>
                            <CardTitle>{language === "ar" ? phase.titleAr : phase.titleEn}</CardTitle>
                            <CardDescription>
                              {t("Duration:", "المدة:")} {language === "ar" ? phase.durationAr : phase.durationEn}
                            </CardDescription>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {(language === "ar" ? phase.itemsAr : phase.itemsEn).map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-muted-foreground">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Daily Routine Tab */}
          <TabsContent value="routine">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  {t("A Day on the ISS", "يوم على محطة الفضاء الدولية")}
                </CardTitle>
                <CardDescription>
                  {t(
                    "Astronauts follow a structured schedule to maximize productivity and maintain health.",
                    "يتبع رواد الفضاء جدولاً منظماً لتحقيق أقصى قدر من الإنتاجية والحفاظ على الصحة."
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {dailyRoutine.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                    >
                      <div className="w-20 text-sm font-mono text-primary shrink-0">
                        {language === "ar" ? item.timeAr : item.timeEn}
                      </div>
                      <div className="text-muted-foreground">
                        {language === "ar" ? item.activityAr : item.activityEn}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-primary" />
                  {t("Essential Astronaut Skills", "مهارات رائد الفضاء الأساسية")}
                </CardTitle>
                <CardDescription>
                  {t(
                    "Key competencies that astronauts must develop and maintain.",
                    "الكفاءات الرئيسية التي يجب على رواد الفضاء تطويرها والحفاظ عليها."
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.nameEn}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">
                        {language === "ar" ? skill.nameAr : skill.nameEn}
                      </span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz">
            <div className="max-w-xl mx-auto">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold mb-2">
                    {t("Are You Astronaut Material?", "هل أنت مادة رائد فضاء؟")}
                  </h2>
                  <p className="text-muted-foreground">
                    {t(
                      "Take this fun quiz to see if you have what it takes!",
                      "خذ هذا الاختبار الممتع لترى إذا كان لديك ما يلزم!"
                    )}
                  </p>
                </div>
                <AstronautQuiz />
              </motion.div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
