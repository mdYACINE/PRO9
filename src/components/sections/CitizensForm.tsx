import { motion } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "@/components/ui-campaign/SectionHeading";
import { GoldButton } from "@/components/ui-campaign/GoldButton";
import { wilayas } from "@/data/site";
import { Send, CheckCircle2 } from "lucide-react";
import { z } from "zod";

// تعريب رسائل التحقق من صحة البيانات
const schema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جداً").max(100),
  wilaya: z.string().min(1, "يرجى اختيار الولاية"),
  problem: z.string().trim().min(10, "يرجى وصف انشغالك بوضوح (10 أحرف على الأقل)").max(1000),
});

export function CitizensForm() {
  const [form, setForm] = useState({ name: "", wilaya: "", problem: "" });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. التحقق من صحة البيانات
    const r = schema.safeParse(form);
    if (!r.success) {
      setError(r.error.issues[0].message);
      return;
    }
    
    setError(null);
    setIsSubmitting(true);

    try {
      // 2. إرسال البيانات إلى Formspree
      // ⚠️ قم بتغيير هذا الرابط إلى الرابط الخاص بك من Formspree
      const response = await fetch("https://formspree.io/f/xnjryron", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          "الاسم": form.name,
          "الولاية": form.wilaya,
          "الانشغال_أو_المقترح": form.problem
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setError("عذراً، حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة لاحقاً.");
      }
    } catch (err) {
      setError("تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="citoyens" className="relative py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="أصواتكم تهمنا"
          title="شاركنا انشغالاتك وتطلعاتك"
          subtitle="صوتك يبني برنامجنا. فريقنا يقرأ كل رسالة بعناية لتكون جزءاً من مقترحاتنا وحلولنا القادمة لبناء جزائر أفضل."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-16 max-w-3xl"
        >
          <div className="relative rounded-3xl gradient-border glass p-2">
            <div className="rounded-[1.4rem] bg-background/40 p-8 md:p-12">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center"
                >
                  <CheckCircle2 className="mx-auto mb-6 text-gold" size={56} />
                  <h3 className="font-display text-3xl font-bold">شكراً لك، {form.name}.</h3>
                  <p className="mt-3 text-muted-foreground text-lg">
                    لقد تم إرسال رسالتك إلى فريق الحملة بنجاح.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-6">
                  <Field label="الاسم الكامل">
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="اكتب اسمك الكامل"
                      maxLength={100}
                      className="w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground/50"
                      disabled={isSubmitting}
                    />
                  </Field>

                  <Field label="الولاية">
                    <select
                      value={form.wilaya}
                      onChange={(e) => setForm({ ...form, wilaya: e.target.value })}
                      className="w-full bg-transparent text-lg outline-none cursor-pointer"
                      disabled={isSubmitting}
                    >
                      <option value="" className="bg-background">
                        اختر ولايتك من القائمة
                      </option>
                      {wilayas.map((w) => (
                        <option key={w} value={w} className="bg-background">
                          {w}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="انشغالك أو مقترحك">
                    <textarea
                      value={form.problem}
                      onChange={(e) => setForm({ ...form, problem: e.target.value })}
                      placeholder="صف الوضع الذي تواجهه، أو شاركنا مقترحك..."
                      rows={5}
                      maxLength={1000}
                      className="w-full resize-none bg-transparent text-base outline-none placeholder:text-muted-foreground/50"
                      disabled={isSubmitting}
                    />
                  </Field>

                  {error && (
                    <div className="text-sm font-semibold text-red-500">{error}</div>
                  )}

                  <div className="flex flex-col-reverse items-center justify-between gap-4 pt-2 sm:flex-row">
                    <span className="text-xs text-muted-foreground">
                      * بياناتك تبقى سرية ومحفوظة تماماً.
                    </span>
                    <GoldButton type="submit" disabled={isSubmitting}>
                      {isSubmitting ? (
                        "جاري الإرسال..."
                      ) : (
                        <>
                          إرسال <Send size={14} className="mr-2 -scale-x-100" />
                        </>
                      )}
                    </GoldButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// مكون الحقل (تم تعديل الخطوط والمسافات لتناسب العربية)
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block rounded-2xl border border-foreground/10 bg-foreground/[0.02] px-5 py-4 transition-colors focus-within:border-gold/50 cursor-text">
      <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-gold/80">
        {label}
      </div>
      {children}
    </label>
  );
}