import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, candidate } from "@/data/site";
import { GoldButton } from "@/components/ui-campaign/GoldButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container-page flex items-center justify-between">
        <a href="#accueil" className="flex items-center gap-3">
          <div className="relative grid h-10 w-10 place-items-center rounded-full gradient-gold shadow-gold">
            <span className="font-display text-lg font-semibold text-gold-foreground">ك</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg tracking-wide">{candidate.name}</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">2025</div>
          </div>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <GoldButton href="#citoyens">انضم للحملة</GoldButton>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-full glass lg:hidden"
          aria-label="القائمة"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="container-page mt-4 lg:hidden"
          >
            <div className="glass rounded-2xl p-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-base text-foreground/90"
                  >
                    {l.label}
                  </a>
                ))}
                <GoldButton href="#citoyens">انضم للحملة</GoldButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}