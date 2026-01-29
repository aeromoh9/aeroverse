import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { Instagram } from "lucide-react";
import { Send } from "lucide-react";
import {
  Mail,
  Github,
  Linkedin,
  Twitter,
  MessageSquare,
  MapPin,
  Clock,
  CheckCircle2,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ✅ هنا الإنشاء الصحيح للـ mutation
  const contactMutation = trpc.system.contact.send.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error(t("Please fill in all fields", "يرجى ملء جميع الحقول"));
      return;
    }

    setIsSubmitting(true);

    try {
      // ✅ هنا الإرسال الحقيقي للرسالة
      await contactMutation.mutateAsync({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success(t("Message sent successfully!", "تم إرسال الرسالة بنجاح!"));

      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
        setIsSubmitted(false);
      }, 3000);

    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
      toast.error(t("Failed to send message", "فشل إرسال الرسالة"));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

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
            <Mail className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              {t("Contact Us", "اتصل بنا")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Have questions, suggestions, or feedback? We'd love to hear from you!",
              "لديك أسئلة أو اقتراحات أو ملاحظات؟ نحب أن نسمع منك!"
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Contact Form */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  {t("Send a Message", "أرسل رسالة")}
                </CardTitle>
                <CardDescription>
                  {t("Fill out the form below and we'll get back to you soon.", "املأ النموذج أدناه وسنرد عليك قريباً.")}
                </CardDescription>
              </CardHeader>

              <CardContent>
                {isSubmitted ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-8"
                  >
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">
                      {t("Message Sent!", "تم إرسال الرسالة!")}
                    </h3>
                    <p className="text-muted-foreground">
                      {t("Thank you for reaching out. We'll respond as soon as possible.", "شكراً لتواصلك معنا. سنرد في أقرب وقت ممكن.")}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                      <Label htmlFor="name">{t("Your Name", "اسمك")}</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t("Enter your name", "أدخل اسمك")}
                        disabled={isSubmitting}
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">{t("Email Address", "البريد الإلكتروني")}</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t("Enter your email", "أدخل بريدك الإلكتروني")}
                        disabled={isSubmitting}
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">{t("Message", "الرسالة")}</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t("Write your message here...", "اكتب رسالتك هنا...")}
                        rows={5}
                        disabled={isSubmitting}
                      />
                    </div>

                    <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {t("Sending...", "جاري الإرسال...")}
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          {t("Send Message", "إرسال الرسالة")}
                        </>
                      )}
                    </Button>

                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
{/* Contact Info */}
<motion.div
  initial={{ x: 30, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.5 }}
  className="space-y-6"
>
  {/* Info Cards */}
  <Card>
    <CardContent className="pt-6">
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">{t("Email", "البريد الإلكتروني")}</h3>
            <p className="text-muted-foreground">mohammedgamie9@gmail.com</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">{t("Response Time", "وقت الاستجابة")}</h3>
            <p className="text-muted-foreground">
              {t("Usually within 24-48 hours", "عادة خلال 24-48 ساعة")}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">{t("Location", "الموقع")}</h3>
            <p className="text-muted-foreground">
              {t("Available worldwide, online", "متاح عالمياً، عبر الإنترنت")}
            </p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>

  {/* Social Links */}
  <Card>
    <CardHeader>
      <CardTitle className="text-lg">{t("Connect With Us", "تواصل معنا")}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="flex flex-wrap gap-3">
        <a href="https://github.com/aeromoh9" target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="lg" className="gap-2">
            <Github className="w-5 h-5" />
            GitHub
          </Button>
        </a>

        <a href="https://www.linkedin.com/in/mohammed-gamie-2b8884344/" target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="lg" className="gap-2">
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </Button>
        </a>

        <a href="https://x.com/mohammed5594686" target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="lg" className="gap-2">
            <Twitter className="w-5 h-5" />
            Twitter
          </Button>
        </a>

        <a href="https://instagram.com/8_y9m" target="_blank">
  <Button variant="outline" size="lg" className="gap-2">
    <Instagram className="w-5 h-5" />
    Instagram
  </Button>
</a>

<a href="https://t.me/llung" target="_blank" rel="noopener noreferrer">
  <Button variant="outline" size="lg" className="gap-2">
    <Send className="w-5 h-5" />
    Telegram
  </Button>
</a>


      </div>
    </CardContent>
  </Card>

  {/* FAQ Teaser */}
  <Card className="bg-primary/5 border-primary/20">
    <CardContent className="pt-6">
      <h3 className="font-semibold mb-2">{t("Frequently Asked Questions", "الأسئلة الشائعة")}</h3>
      <p className="text-muted-foreground text-sm mb-4">
        {t(
          "Before reaching out, you might find your answer in our courses or articles section.",
          "قبل التواصل، قد تجد إجابتك في قسم الدورات أو المقالات."
        )}
      </p>
      <div className="space-y-2 text-sm">
        <p className="text-muted-foreground">• {t("How do I use the calculators?", "كيف أستخدم الحاسبات؟")}</p>
        <p className="text-muted-foreground">• {t("Are the courses free?", "هل الدورات مجانية؟")}</p>
        <p className="text-muted-foreground">• {t("Can I contribute content?", "هل يمكنني المساهمة بمحتوى؟")}</p>
      </div>
    </CardContent>
  </Card>
</motion.div>

          {/* Contact Info */}
           
        </div>
      </div>
    </div>
  );
}
