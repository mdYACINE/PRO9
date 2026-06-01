import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui-campaign/SectionHeading";
import { program } from "@/data/site";
import { ArrowUpLeft } from "lucide-react"; // تم تغيير السهم ليناسب الاتجاه العربي

export function Program() {
  return (
    <section id="programme" className="relative py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/20 to-transparent" />
      <div className="container-page">
        <SectionHeading
          eyebrow="البرنامج الانتخابي"
          title="ستة التزامات لبناء المستقبل"
          subtitle="إجراءات ملموسة، مرقمة، وقابلة للتنفيذ منذ العهدة الأولى — لنجعل من الجزائر أمة حديثة ومزدهرة."
        />

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {program.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl gradient-border glass p-8 transition-shadow duration-500 hover:shadow-elegant"
              >
                {/* hover glow - تم تعديل الاتجاه لليسار */}
                <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-gold/0 blur-3xl transition-all duration-700 group-hover:bg-gold/20" />

                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-foreground/10 to-foreground/0 ring-1 ring-foreground/10">
                  <Icon className="text-gold" size={26} />
                </div>

                <div className="mb-2 text-sm font-bold uppercase tracking-wider text-gold/80">
                  0{i + 1}
                </div>
                <h3 className="font-display text-2xl font-bold md:text-3xl">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{p.desc}</p>

                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  اكتشف التفاصيل <ArrowUpLeft size={16} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}