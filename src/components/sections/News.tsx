import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui-campaign/SectionHeading";
import { news } from "@/data/site";
import { Calendar, ArrowUpLeft } from "lucide-react"; // تم تغيير السهم ليناسب الاتجاه العربي

export function News() {
  return (
    <section id="actualites" className="relative py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="المستجدات"
          title="الحملة في الميدان"
          subtitle="تابع التجمعات، اللقاءات، وأبرز محطات الحملة الانتخابية التي نقودها عن قرب مع المواطنين في كل ولايات الوطن."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {news.map((n, i) => (
            <motion.article
              key={n.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="group cursor-pointer overflow-hidden rounded-3xl gradient-border glass"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={n.img}
                  alt={n.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                {/* تم تعديل التموضع لليمين (right-4 بدلاً من left-4) ليناسب التنسيق العربي */}
                <span className="absolute right-4 top-4 rounded-full bg-gold/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-foreground">
                  {n.tag}
                </span>
              </div>
              <div className="p-7">
                <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                  <Calendar size={12} className="text-gold" />
                  {n.date}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight transition-colors group-hover:text-gold">
                  {n.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{n.excerpt}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold">
                  اقرأ المزيد{" "}
                  {/* تم تعديل اتجاه حركة السهم عند التمرير ليتجه لليسار */}
                  <ArrowUpLeft
                    size={14}
                    className="transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}