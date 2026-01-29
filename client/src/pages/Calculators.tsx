import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
import { Calculator, Rocket, Globe, Orbit, Gauge, Scale, ArrowRight } from "lucide-react";

// Planet data for gravity calculator
const planets = [
  { name: "Mercury", nameAr: "عطارد", gravity: 3.7, radius: 2439.7, mass: 3.285e23 },
  { name: "Venus", nameAr: "الزهرة", gravity: 8.87, radius: 6051.8, mass: 4.867e24 },
  { name: "Earth", nameAr: "الأرض", gravity: 9.81, radius: 6371, mass: 5.972e24 },
  { name: "Moon", nameAr: "القمر", gravity: 1.62, radius: 1737.4, mass: 7.342e22 },
  { name: "Mars", nameAr: "المريخ", gravity: 3.71, radius: 3389.5, mass: 6.39e23 },
  { name: "Jupiter", nameAr: "المشتري", gravity: 24.79, radius: 69911, mass: 1.898e27 },
  { name: "Saturn", nameAr: "زحل", gravity: 10.44, radius: 58232, mass: 5.683e26 },
  { name: "Uranus", nameAr: "أورانوس", gravity: 8.69, radius: 25362, mass: 8.681e25 },
  { name: "Neptune", nameAr: "نبتون", gravity: 11.15, radius: 24622, mass: 1.024e26 },
];

function DeltaVCalculator() {
  const { t } = useLanguage();
  const [isp, setIsp] = useState("");
  const [m0, setM0] = useState("");
  const [mf, setMf] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const ispVal = parseFloat(isp);
    const m0Val = parseFloat(m0);
    const mfVal = parseFloat(mf);
    if (ispVal > 0 && m0Val > 0 && mfVal > 0 && m0Val > mfVal) {
      const g0 = 9.81;
      const deltaV = ispVal * g0 * Math.log(m0Val / mfVal);
      setResult(deltaV);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Rocket className="w-5 h-5 text-primary" />
          {t("Delta-V Calculator", "حاسبة دلتا-في")}
        </CardTitle>
        <CardDescription>
          {t(
            "Calculate the change in velocity using the Tsiolkovsky rocket equation",
            "احسب التغير في السرعة باستخدام معادلة تسيولكوفسكي للصواريخ"
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-3 rounded-lg text-sm font-mono text-center">
          ΔV = Isp × g₀ × ln(m₀/mf)
        </div>
        <div className="grid gap-4">
          <div>
            <Label>{t("Specific Impulse (Isp) in seconds", "النبضة النوعية (Isp) بالثواني")}</Label>
            <Input
              type="number"
              value={isp}
              onChange={(e) => setIsp(e.target.value)}
              placeholder="e.g., 350"
            />
          </div>
          <div>
            <Label>{t("Initial Mass (m₀) in kg", "الكتلة الابتدائية (m₀) بالكيلوغرام")}</Label>
            <Input
              type="number"
              value={m0}
              onChange={(e) => setM0(e.target.value)}
              placeholder="e.g., 100000"
            />
          </div>
          <div>
            <Label>{t("Final Mass (mf) in kg", "الكتلة النهائية (mf) بالكيلوغرام")}</Label>
            <Input
              type="number"
              value={mf}
              onChange={(e) => setMf(e.target.value)}
              placeholder="e.g., 30000"
            />
          </div>
          <Button onClick={calculate} className="gap-2">
            <Calculator className="w-4 h-4" />
            {t("Calculate", "احسب")}
          </Button>
          {result !== null && (
            <div className="bg-primary/10 p-4 rounded-lg text-center">
              <div className="text-sm text-muted-foreground">{t("Delta-V", "دلتا-في")}</div>
              <div className="text-2xl font-bold text-primary">{result.toFixed(2)} m/s</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function EscapeVelocityCalculator() {
  const { t, language } = useLanguage();
  const [selectedPlanet, setSelectedPlanet] = useState("Earth");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const planet = planets.find((p) => p.name === selectedPlanet);
    if (planet) {
      const G = 6.674e-11;
      const ve = Math.sqrt((2 * G * planet.mass) / (planet.radius * 1000));
      setResult(ve / 1000); // Convert to km/s
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-primary" />
          {t("Escape Velocity Calculator", "حاسبة سرعة الإفلات")}
        </CardTitle>
        <CardDescription>
          {t(
            "Calculate the minimum velocity needed to escape a celestial body's gravity",
            "احسب السرعة الدنيا اللازمة للإفلات من جاذبية جرم سماوي"
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-3 rounded-lg text-sm font-mono text-center">
          Ve = √(2GM/r)
        </div>
        <div className="grid gap-4">
          <div>
            <Label>{t("Select Planet/Moon", "اختر الكوكب/القمر")}</Label>
            <Select value={selectedPlanet} onValueChange={setSelectedPlanet}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {planets.map((planet) => (
                  <SelectItem key={planet.name} value={planet.name}>
                    {language === "ar" ? planet.nameAr : planet.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={calculate} className="gap-2">
            <Calculator className="w-4 h-4" />
            {t("Calculate", "احسب")}
          </Button>
          {result !== null && (
            <div className="bg-primary/10 p-4 rounded-lg text-center">
              <div className="text-sm text-muted-foreground">{t("Escape Velocity", "سرعة الإفلات")}</div>
              <div className="text-2xl font-bold text-primary">{result.toFixed(2)} km/s</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function OrbitalPeriodCalculator() {
  const { t } = useLanguage();
  const [altitude, setAltitude] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const altKm = parseFloat(altitude);
    if (altKm >= 0) {
      const earthRadius = 6371; // km
      const mu = 3.986e14; // Earth's gravitational parameter (m³/s²)
      const r = (earthRadius + altKm) * 1000; // Convert to meters
      const T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / mu);
      setResult(T / 60); // Convert to minutes
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Orbit className="w-5 h-5 text-primary" />
          {t("Orbital Period Calculator", "حاسبة الفترة المدارية")}
        </CardTitle>
        <CardDescription>
          {t(
            "Calculate the time for one complete orbit around Earth",
            "احسب الوقت اللازم لإكمال دورة واحدة حول الأرض"
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-3 rounded-lg text-sm font-mono text-center">
          T = 2π√(r³/μ)
        </div>
        <div className="grid gap-4">
          <div>
            <Label>{t("Altitude above Earth (km)", "الارتفاع فوق الأرض (كم)")}</Label>
            <Input
              type="number"
              value={altitude}
              onChange={(e) => setAltitude(e.target.value)}
              placeholder="e.g., 400 (ISS altitude)"
            />
          </div>
          <Button onClick={calculate} className="gap-2">
            <Calculator className="w-4 h-4" />
            {t("Calculate", "احسب")}
          </Button>
          {result !== null && (
            <div className="bg-primary/10 p-4 rounded-lg text-center">
              <div className="text-sm text-muted-foreground">{t("Orbital Period", "الفترة المدارية")}</div>
              <div className="text-2xl font-bold text-primary">{result.toFixed(2)} {t("minutes", "دقيقة")}</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function ThrustCalculator() {
  const { t } = useLanguage();
  const [massFlowRate, setMassFlowRate] = useState("");
  const [exhaustVelocity, setExhaustVelocity] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const mdot = parseFloat(massFlowRate);
    const ve = parseFloat(exhaustVelocity);
    if (mdot > 0 && ve > 0) {
      const thrust = mdot * ve;
      setResult(thrust / 1000); // Convert to kN
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gauge className="w-5 h-5 text-primary" />
          {t("Rocket Thrust Calculator", "حاسبة دفع الصاروخ")}
        </CardTitle>
        <CardDescription>
          {t(
            "Calculate thrust from mass flow rate and exhaust velocity",
            "احسب الدفع من معدل تدفق الكتلة وسرعة العادم"
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-3 rounded-lg text-sm font-mono text-center">
          F = ṁ × Ve
        </div>
        <div className="grid gap-4">
          <div>
            <Label>{t("Mass Flow Rate (kg/s)", "معدل تدفق الكتلة (كجم/ث)")}</Label>
            <Input
              type="number"
              value={massFlowRate}
              onChange={(e) => setMassFlowRate(e.target.value)}
              placeholder="e.g., 500"
            />
          </div>
          <div>
            <Label>{t("Exhaust Velocity (m/s)", "سرعة العادم (م/ث)")}</Label>
            <Input
              type="number"
              value={exhaustVelocity}
              onChange={(e) => setExhaustVelocity(e.target.value)}
              placeholder="e.g., 3500"
            />
          </div>
          <Button onClick={calculate} className="gap-2">
            <Calculator className="w-4 h-4" />
            {t("Calculate", "احسب")}
          </Button>
          {result !== null && (
            <div className="bg-primary/10 p-4 rounded-lg text-center">
              <div className="text-sm text-muted-foreground">{t("Thrust", "الدفع")}</div>
              <div className="text-2xl font-bold text-primary">{result.toFixed(2)} kN</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function GravityCalculator() {
  const { t, language } = useLanguage();
  const [selectedPlanet, setSelectedPlanet] = useState("Earth");
  const [mass, setMass] = useState("");
  const [result, setResult] = useState<{ weight: number; gravity: number } | null>(null);

  const calculate = () => {
    const planet = planets.find((p) => p.name === selectedPlanet);
    const massKg = parseFloat(mass);
    if (planet && massKg > 0) {
      const weight = massKg * planet.gravity;
      setResult({ weight, gravity: planet.gravity });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-primary" />
          {t("Gravity Calculator", "حاسبة الجاذبية")}
        </CardTitle>
        <CardDescription>
          {t(
            "Calculate weight on different planets and moons",
            "احسب الوزن على كواكب وأقمار مختلفة"
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-3 rounded-lg text-sm font-mono text-center">
          W = m × g
        </div>
        <div className="grid gap-4">
          <div>
            <Label>{t("Select Planet/Moon", "اختر الكوكب/القمر")}</Label>
            <Select value={selectedPlanet} onValueChange={setSelectedPlanet}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {planets.map((planet) => (
                  <SelectItem key={planet.name} value={planet.name}>
                    {language === "ar" ? planet.nameAr : planet.name} (g = {planet.gravity} m/s²)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>{t("Mass (kg)", "الكتلة (كجم)")}</Label>
            <Input
              type="number"
              value={mass}
              onChange={(e) => setMass(e.target.value)}
              placeholder="e.g., 70"
            />
          </div>
          <Button onClick={calculate} className="gap-2">
            <Calculator className="w-4 h-4" />
            {t("Calculate", "احسب")}
          </Button>
          {result !== null && (
            <div className="bg-primary/10 p-4 rounded-lg text-center space-y-2">
              <div>
                <div className="text-sm text-muted-foreground">{t("Surface Gravity", "جاذبية السطح")}</div>
                <div className="text-xl font-bold text-primary">{result.gravity} m/s²</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{t("Weight", "الوزن")}</div>
                <div className="text-2xl font-bold text-primary">{result.weight.toFixed(2)} N</div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function PayloadMassCalculator() {
  const { t } = useLanguage();
  const [totalMass, setTotalMass] = useState("");
  const [structureMass, setStructureMass] = useState("");
  const [fuelMass, setFuelMass] = useState("");
  const [result, setResult] = useState<{ payload: number; ratio: number } | null>(null);

  const calculate = () => {
    const total = parseFloat(totalMass);
    const structure = parseFloat(structureMass);
    const fuel = parseFloat(fuelMass);
    if (total > 0 && structure >= 0 && fuel >= 0) {
      const payload = total - structure - fuel;
      const ratio = (payload / total) * 100;
      setResult({ payload: Math.max(0, payload), ratio: Math.max(0, ratio) });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-primary" />
          {t("Payload Mass Calculator", "حاسبة كتلة الحمولة")}
        </CardTitle>
        <CardDescription>
          {t(
            "Calculate available payload capacity from rocket mass budget",
            "احسب سعة الحمولة المتاحة من ميزانية كتلة الصاروخ"
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-3 rounded-lg text-sm font-mono text-center">
          Payload = Total - Structure - Fuel
        </div>
        <div className="grid gap-4">
          <div>
            <Label>{t("Total Rocket Mass (kg)", "الكتلة الإجمالية للصاروخ (كجم)")}</Label>
            <Input
              type="number"
              value={totalMass}
              onChange={(e) => setTotalMass(e.target.value)}
              placeholder="e.g., 500000"
            />
          </div>
          <div>
            <Label>{t("Structure Mass (kg)", "كتلة الهيكل (كجم)")}</Label>
            <Input
              type="number"
              value={structureMass}
              onChange={(e) => setStructureMass(e.target.value)}
              placeholder="e.g., 30000"
            />
          </div>
          <div>
            <Label>{t("Fuel Mass (kg)", "كتلة الوقود (كجم)")}</Label>
            <Input
              type="number"
              value={fuelMass}
              onChange={(e) => setFuelMass(e.target.value)}
              placeholder="e.g., 450000"
            />
          </div>
          <Button onClick={calculate} className="gap-2">
            <Calculator className="w-4 h-4" />
            {t("Calculate", "احسب")}
          </Button>
          {result !== null && (
            <div className="bg-primary/10 p-4 rounded-lg text-center space-y-2">
              <div>
                <div className="text-sm text-muted-foreground">{t("Payload Mass", "كتلة الحمولة")}</div>
                <div className="text-2xl font-bold text-primary">{result.payload.toFixed(2)} kg</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{t("Payload Ratio", "نسبة الحمولة")}</div>
                <div className="text-xl font-bold text-primary">{result.ratio.toFixed(2)}%</div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Calculators() {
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
            <Calculator className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t("Space Calculators", "حاسبات الفضاء")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Interactive calculators for essential aerospace engineering calculations.",
              "حاسبات تفاعلية لحسابات هندسة الفضاء الأساسية."
            )}
          </p>
        </motion.div>

        {/* Calculators Grid */}
        <Tabs defaultValue="delta-v" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8">
            <TabsTrigger value="delta-v" className="text-xs sm:text-sm">
              {t("Delta-V", "دلتا-في")}
            </TabsTrigger>
            <TabsTrigger value="escape" className="text-xs sm:text-sm">
              {t("Escape V", "سرعة الإفلات")}
            </TabsTrigger>
            <TabsTrigger value="orbital" className="text-xs sm:text-sm">
              {t("Orbital", "المدار")}
            </TabsTrigger>
            <TabsTrigger value="thrust" className="text-xs sm:text-sm">
              {t("Thrust", "الدفع")}
            </TabsTrigger>
            <TabsTrigger value="gravity" className="text-xs sm:text-sm">
              {t("Gravity", "الجاذبية")}
            </TabsTrigger>
            <TabsTrigger value="payload" className="text-xs sm:text-sm">
              {t("Payload", "الحمولة")}
            </TabsTrigger>
          </TabsList>

          <div className="max-w-2xl mx-auto">
            <TabsContent value="delta-v">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <DeltaVCalculator />
              </motion.div>
            </TabsContent>
            <TabsContent value="escape">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <EscapeVelocityCalculator />
              </motion.div>
            </TabsContent>
            <TabsContent value="orbital">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <OrbitalPeriodCalculator />
              </motion.div>
            </TabsContent>
            <TabsContent value="thrust">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ThrustCalculator />
              </motion.div>
            </TabsContent>
            <TabsContent value="gravity">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <GravityCalculator />
              </motion.div>
            </TabsContent>
            <TabsContent value="payload">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <PayloadMassCalculator />
              </motion.div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
