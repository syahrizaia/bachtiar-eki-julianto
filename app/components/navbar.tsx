import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Cpu, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const navItems = [
  { name: "Beranda", href: "/" },
  { name: "Keahlian", href: "/skills" },
  { name: "Proyek", href: "/projects" },
  { name: "Tentang", href: "/about" },
  { name: "Kontak", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Mendeteksi efek scroll untuk mengubah kepekatan efek "Liquid Glass"
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 p-4 md:p-6 transition-all duration-500">
      <nav
        className={`max-w-5xl mx-auto rounded-2xl transition-all duration-500 relative ${
          isScrolled
            ? "bg-neutral-950/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(59,130,246,0.1)] py-3 px-6"
            : "bg-transparent border border-transparent py-5 px-6"
        }`}
        style={{
          boxShadow: isScrolled 
            ? "inset 0 1px 1px 0 rgba(255, 255, 255, 0.15), 0 8px 32px 0 rgba(0, 0, 0, 0.4)" 
            : "none"
        }}
      >
        <div className="flex items-center justify-between">
          
          {/* LOGO BRAND */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600/20 group-hover:border-blue-400/50 transition-all duration-300 shadow-inner">
              <Cpu size={18} className="group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <span className="text-white font-semibold font-mono tracking-tight text-sm md:text-base">
              Bachtiar<span className="text-blue-400">.net</span>
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item, idx) => (
              <Link
                key={item.name}
                to={item.href}
                className="relative px-4 py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-300 z-10"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Liquid Highlight Indicator (Pill Bubble Effect) */}
                {hoveredIndex === idx && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    className="absolute inset-0 bg-white/5 border border-white/5 rounded-xl -z-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA BUTTON DESKTOP */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 hover:from-blue-600 hover:to-blue-500 border border-blue-500/30 text-blue-300 hover:text-white text-xs font-semibold tracking-wide transition-all duration-300 shadow-lg shadow-blue-950/20"
            >
              Hire Me <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* MOBILE TOGGLE BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-neutral-300 hover:text-white focus:outline-none"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* MOBILE MENU LAYER */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute top-full left-0 w-full mt-2 p-3 bg-neutral-950/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl flex flex-col gap-1 md:hidden"
              style={{
                boxShadow: "inset 0 1px 1px 0 rgba(255, 255, 255, 0.1), 0 20px 40px rgba(0,0,0,0.6)"
              }}
            >
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  {item.name}
                </Link>
              ))}
              <div className="h-px bg-white/10 my-2 px-4" />
              <a
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm shadow-md"
              >
                Hire Me
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}