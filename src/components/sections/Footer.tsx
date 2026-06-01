import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone, ArrowLeft } from "lucide-react";
import { candidate, navLinks } from "@/data/site";
import { motion } from "framer-motion";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) setDone(true);
  };

  return (
    <footer className="relative mt-20 border-t border-foreground/10 bg-gradient-to-b from-background to-secondary pt-24">
      <div className="container-page">
        {/* Newsletter CTA */}
        <div className="relative overflow-hidden rounded-3xl gradient-border glass p-10 md:p-14">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-gold">النشرة البريدية</div>
              <h3 className="font-display text-3xl font-bold leading-tight md:text-4xl">
                ابقَ في قلب الحملة الانتخابية
              </h3>
              <p className="mt-3 text-muted-foreground text-lg">
                اشترك لتصلك بياناتنا، فعالياتنا، ومقترحاتنا حصرياً قبل الجميع.
              </p>
            </div>
            <form onSubmit={subscribe} className="flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/5 p-1.5 px-6">
              <Mail size={16} className="text-gold" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="البريد_الإلكتروني@dz.com"
                className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground/60 text-left"
                dir="ltr"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full gradient-gold px-5 py-2.5 text-sm font-bold text-gold-foreground"
              >
                {done ? "شكراً لك!" : <>اشتراك <ArrowLeft size={14} className="mr-1" /></>}
              </motion.button>
            </form>
          </div>
        </div>

        {/* Main grid */}
        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full gradient-gold">
                <span className="font-display text-xl font-bold text-gold-foreground">ك</span>
              </div>
              <div>
                <div className="font-display text-xl font-bold">{candidate.name}</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-gold mt-1">
                  الرئاسيات الجزائرية 2025
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              "خدمة الوطن شرف، ومسؤولية نلتزم بها." معاً، نكتب الفصل القادم والأكثر إشراقاً من تاريخ الجزائر.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-foreground/10 transition-all hover:border-gold hover:bg-gold/10 hover:text-gold"
                  aria-label="وسيلة تواصل اجتماعي"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="mb-5 text-xs font-bold uppercase tracking-wider text-gold">روابط سريعة</div>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm font-semibold text-foreground/80 hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="mb-5 text-xs font-bold uppercase tracking-wider text-gold">المقر المركزي للحملة</div>
            <ul className="space-y-4 text-sm font-semibold text-foreground/80">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 text-gold shrink-0" />
                12 شارع محمد الخامس، الجزائر الوسطى، 16000
              </li>
              <li className="flex gap-3" dir="ltr">
                <Phone size={16} className="mt-0.5 text-gold shrink-0" /> 
                <span className="w-full text-right">+213 21 00 00 00</span>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-0.5 text-gold shrink-0" /> contact@belkacem2025.dz
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-foreground/10 py-8 text-xs font-semibold text-muted-foreground md:flex-row">
          <div>© 2025 لجنة دعم ومساندة كريم بلقاسم. جميع الحقوق محفوظة.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">الشروط القانونية</a>
            <a href="#" className="hover:text-gold">سياسة الخصوصية</a>
          </div>
        </div>
      </div>
    </footer>
  );
}