import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui-campaign/SectionHeading";
import { candidate, stats, timeline } from "@/data/site";
import { Quote } from "lucide-react";

export function About() {
  return (
    <section id="candidat" className="relative py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="المرشح"
          title="مسيرة حافلة في خدمة الوطن"
          subtitle={candidate.bioShort}
        />

        {/* Mission / Vision */}
        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {[
            { label: "رسالتنا", body: candidate.mission },
            { label: "رؤيتنا", body: candidate.vision },
          ].map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="relative gradient-border rounded-3xl glass p-10"
            >
              <Quote className="mb-6 text-gold" size={32} />
              <div className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">
                {b.label}
              </div>
              <p className=" text-[22px] leading-relaxed text-foreground/80 ">
                {b.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/5 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="bg-background/60 px-8 py-10 text-center"
            >
              <div
                className="text-5xl font-medium text-gold  flex justify-center gap-1"
                dir="ltr"
              >
                {" "}
                {s.value}
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <h3 className="mb-10 text-center font-display text-3xl font-bold text-foreground/90 md:text-4xl">
            المسار والالتزامات
          </h3>
          <div className="relative mx-auto max-w-3xl">
            {/* Timeline Center Line (Adjusted for RTL) */}
            <div className="absolute right-4 top-0 h-full w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:right-1/2" />

            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className={`relative mb-12 grid grid-cols-[2rem_1fr] gap-6 md:grid-cols-2 md:gap-12 ${
                  i % 2 === 0 ? "" : "md:[direction:ltr]"
                }`}
              >
                <div className="hidden md:block" />
                <div className="md:[direction:rtl]">
                  {/* Timeline Dot (Adjusted for RTL) */}
                  <div className="absolute right-4 top-1.5 h-3 w-3 translate-x-1/2 rounded-full gradient-gold shadow-gold md:right-1/2" />
                  <div className="pr-12 md:pr-0">
                    <div className="text-sm font-bold uppercase tracking-wider text-gold">
                      {t.year}
                    </div>
                    <div className="mt-1 font-display text-2xl font-bold">
                      {t.title}
                    </div>
                    <div className="mt-2 text-muted-foreground leading-relaxed">
                      {t.desc}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
