import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui-campaign/SectionHeading";
import { testimonials } from "@/data/site";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-gradient-to-r from-primary/20 via-transparent to-gold/10 blur-3xl" />
      <div className="container-page">
        <SectionHeading
          eyebrow="أصوات الداعمين"
          title="يؤمنون بهذه الرؤية"
          subtitle="مواطنون من كل الولايات ومن مختلف الآفاق، يجمعهم أمل واحد نحو مستقبل أفضل."
        />

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="relative rounded-3xl gradient-border glass p-8 md:p-10"
            >
              {/* تم عكس الأيقونة لتناسب الاتجاه من اليمين لليسار */}
              <Quote className="mb-5 text-gold/60 -scale-x-100" size={28} />
              <blockquote className="font-display text-xl font-bold leading-relaxed text-foreground/90 md:text-2xl">
                «{t.quote}»
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4 border-t border-foreground/10 pt-5">
                <div className="grid h-11 w-11 place-items-center rounded-full gradient-gold font-display text-lg font-bold text-gold-foreground">
                  {/* سيأخذ الحرف الأول من الاسم العربي بشكل صحيح */}
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-lg">{t.name}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}