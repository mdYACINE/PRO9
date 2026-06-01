import { motion } from "framer-motion";
import { ArrowLeft, Play, Sparkles } from "lucide-react";
import heroImg from "@/assets/candidate-hero.jpg";
import { candidate } from "@/data/site";
import { GoldButton } from "@/components/ui-campaign/GoldButton";

export function Hero() {
  return (
    <section id="accueil" className="relative isolate min-h-screen overflow-hidden pt-32">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-hero" />
      <motion.div
        aria-hidden
        className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold/20 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-primary/40 blur-[140px]"
        animate={{ x: [0, -50, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating decorative dots */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-gold/60"
            style={{ right: `${10 + i * 14}%`, top: `${20 + (i % 3) * 22}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          />
        ))}
      </div>

      <div className="container-page relative grid gap-12 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        {/* Right content (Now left in LTR, but layout flips gracefully with CSS/RTL) */}
        <div className="lg:col-span-7 lg:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs uppercase tracking-[0.1em] text-gold"
          >
            <Sparkles size={12} />
            الانتخابات الرئاسية الجزائرية
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-5xl font-light leading-[1.1] md:text-7xl lg:text-[5.5rem]"
          >
            من أجل جزائر
            <br />
            <span className="gradient-text-gold italic font-normal">جديدة واعدة</span>
            <br />
            معا نصنع الغد
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {candidate.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <GoldButton href="#programme">
              اكتشف البرنامج الانتخابي <ArrowLeft size={16} className="mr-1" />
            </GoldButton>
            <GoldButton variant="outline" href="#candidat">
              <Play size={14} className="ml-2" /> شاهد الفيديو التعريفى
            </GoldButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-foreground/10 pt-8"
          >
            {[
              { v: "69", l: "ولاية" },
              { v: "+500", l: "مؤيد ومناصر" },
              { v: "25", l: "عاماً من الخدمة" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl md:text-3xl text-gold font-bold">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Left: portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto aspect-[3/4] max-w-md">
            {/* gold frame */}
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/40 via-transparent to-primary/40 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] gradient-border shadow-elegant">
              <img
                src={heroImg}
                alt={`${candidate.name}, ${candidate.title}`}
                width={1080}
                height={1440}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
            </div>

            {/* floating card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 bottom-10 hidden w-64 rounded-2xl glass p-4 md:block"
            >
              <div className="text-xs uppercase tracking-widest text-gold font-semibold">شعارنا</div>
              <div className="mt-1 font-display text-base leading-relaxed">
                "خدمة الوطن شرف، ومسؤولية نلتزم بها."
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-8 hidden rounded-2xl glass px-4 py-3 md:block"
            >
              <div className="font-display text-2xl text-gold font-bold">رقم 1</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                في القائمة الانتخابية
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          اسحب للأسفل
        </motion.div>
      </div>
    </section>
  );
}