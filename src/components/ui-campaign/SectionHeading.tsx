import { motion } from "framer-motion";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center" }: Props) {
  const isCenter = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      {eyebrow && (
        <div className={`mb-5 flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}>
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{eyebrow}</span>
          <span className="h-px w-10 bg-gold/60" />
        </div>
      )}
      <h2 className="text-balance text-4xl font-light leading-[1.05] md:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
