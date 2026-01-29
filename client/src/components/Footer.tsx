import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Rocket, Github, Linkedin, Mail, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-card/50 mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Rocket className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold gradient-text">SpaceMindra</span>
            </div>
            <p className="text-muted-foreground text-sm">
              {t(
                "Your gateway to space engineering education.",
                "بوابتك إلى تعليم هندسة الفضاء."
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">{t("Learn", "تعلم")}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/courses" className="hover:text-primary transition-colors">
                  {t("Courses", "الدورات")}
                </Link>
              </li>
              <li>
                <Link href="/rocket-engines" className="hover:text-primary transition-colors">
                  {t("Rocket Engines", "محركات الصواريخ")}
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="hover:text-primary transition-colors">
                  {t("Space Calculators", "حاسبات الفضاء")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold mb-4">{t("Explore", "استكشف")}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/missions" className="hover:text-primary transition-colors">
                  {t("Space Missions", "البعثات الفضائية")}
                </Link>
              </li>
              <li>
                <Link href="/astronauts" className="hover:text-primary transition-colors">
                  {t("Astronauts", "رواد الفضاء")}
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-primary transition-colors">
                  {t("Articles", "المقالات")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold mb-4">{t("Connect", "تواصل")}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  {t("About Us", "من نحن")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  {t("Contact", "اتصل بنا")}
                </Link>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/8_y9m"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t("Support", "الدعم")}
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@spacemindra.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/8_y9m"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                title={t("Follow us on Instagram", "تابعنا على Instagram")}
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} SpaceMindra.{" "}
            {t("All rights reserved.", "جميع الحقوق محفوظة.")}
          </p>
        </div>
      </div>
    </footer>
  );
}
