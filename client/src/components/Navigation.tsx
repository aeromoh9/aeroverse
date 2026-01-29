import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Menu,
  X,
  Rocket,
  Home,
  BookOpen,
  Flame,
  Users,
  Calculator,
  Satellite,
  FileText,
  Info,
  Mail,
  Globe,
} from "lucide-react";

const navItems = [
  { path: "/", labelEn: "Home", labelAr: "الرئيسية", icon: Home },
  { path: "/courses", labelEn: "Courses", labelAr: "الدورات", icon: BookOpen },
  { path: "/rocket-engines", labelEn: "Rocket Engines", labelAr: "محركات الصواريخ", icon: Flame },
  { path: "/astronauts", labelEn: "Astronauts", labelAr: "رواد الفضاء", icon: Users },
  { path: "/calculators", labelEn: "Space Calculators", labelAr: "حاسبات الفضاء", icon: Calculator },
  { path: "/missions", labelEn: "Space Missions", labelAr: "البعثات الفضائية", icon: Satellite },
  { path: "/articles", labelEn: "Articles", labelAr: "المقالات", icon: FileText },
  { path: "/about", labelEn: "About", labelAr: "حول", icon: Info },
  { path: "/contact", labelEn: "Contact", labelAr: "اتصل بنا", icon: Mail },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Rocket className="w-8 h-8 text-primary transition-transform group-hover:rotate-12" />
            <span className="text-xl font-bold gradient-text">SpaceMindra</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              return (
                <Link key={item.path} href={item.path}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    size="sm"
                    className="gap-1.5"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden xl:inline">
                      {t(item.labelEn, item.labelAr)}
                    </span>
                  </Button>
                </Link>
              );
            })}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="ml-2 gap-1.5"
            >
              <Globe className="w-4 h-4" />
              {language === "en" ? "العربية" : "English"}
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="gap-1"
            >
              <Globe className="w-4 h-4" />
              {language === "en" ? "AR" : "EN"}
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side={language === "ar" ? "left" : "right"} className="w-72 bg-card">
                <div className="flex flex-col gap-2 mt-8">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location === item.path;
                    return (
                      <Link key={item.path} href={item.path}>
                        <Button
                          variant={isActive ? "secondary" : "ghost"}
                          className="w-full justify-start gap-3"
                          onClick={() => setIsOpen(false)}
                        >
                          <Icon className="w-5 h-5" />
                          {t(item.labelEn, item.labelAr)}
                        </Button>
                      </Link>
                    );
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
