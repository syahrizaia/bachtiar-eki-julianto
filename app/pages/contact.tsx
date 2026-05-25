import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Mail, MessageSquare, Send, Terminal } from "lucide-react";

export default function KontakPage() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Fungsi utilitas salin teks otomatis (Click to Copy)
  const handleCopy = (textToCopy: string, label: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Simulasi pengiriman pesan formulir
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    // Simulasi delay pengiriman jaringan 1.5 detik
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 4000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-blue-500/30 font-sans relative overflow-x-hidden pt-28 pb-20">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-blue-950/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[5%] right-[-10%] w-[500px] h-[500px] bg-cyan-950/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-14 space-y-3 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">
            / Connection Gateway
          </span>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Hubungi <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Saya</span>
          </h1>
          <p className="text-neutral-400 text-sm md:text-base max-w-xl font-light leading-relaxed">
            Pintu komunikasi terbuka lebar untuk tawaran kerja, proyek lepas, kolaborasi laboratorium, atau sekadar berdiskusi seputar infrastruktur IT.
          </p>
        </div>

        {/* UTAMA GRID */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* SISI KIRI: DIRECT CHANNELS & QUICK COPY (5 COLUMNS) */}
          <div className="md:col-span-5 space-y-4">
            <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase px-1 block">
              Saluran Komunikasi Langsung:
            </span>

            {/* CARD EMAIL QUICK COPY */}
            <div className="p-4 rounded-xl bg-neutral-900/30 border border-neutral-900 flex items-center justify-between gap-4 group">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-blue-400">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono text-neutral-500 block uppercase">Email</span>
                  <span className="text-xs md:text-sm text-neutral-300 font-mono truncate block">npc.operpower@gmail.com</span>
                </div>
              </div>
              <button
                onClick={() => handleCopy("bachtiar.eki@example.com", "email")}
                className="p-2 rounded-lg bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors shrink-0"
                title="Salin Alamat Email"
              >
                {copiedText === "email" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
            </div>

            {/* TAUTAN EKSTERNAL SOSIAL MEDIA */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl bg-neutral-900/10 hover:bg-neutral-900/40 border border-neutral-900/60 hover:border-neutral-800 transition-all flex items-center gap-3 text-neutral-300 hover:text-white group"
              >
                <div className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 group-hover:text-blue-400 transition-colors">
                  {/* <Linkedin size={16} /> */}
                </div>
                <span className="text-xs font-mono font-medium tracking-wide">LinkedIn ↗</span>
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl bg-neutral-900/10 hover:bg-neutral-900/40 border border-neutral-900/60 hover:border-neutral-800 transition-all flex items-center gap-3 text-neutral-300 hover:text-white group"
              >
                <div className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 group-hover:text-white transition-colors">
                  {/* <Github size={16} /> */}
                </div>
                <span className="text-xs font-mono font-medium tracking-wide">GitHub ↗</span>
              </a>
            </div>

            {/* STATUS SERVER PING / FOOTNOTE */}
            <div className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-900 text-[11px] font-mono text-neutral-500 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Gateway Status: Operational</span>
              </div>
              <p className="font-light">Waktu respons rata-rata pesan formulir: &lt; 24 jam kerja.</p>
            </div>
          </div>

          {/* SISI KANAN: FORMULIR PESAN INTERAKTIF (7 COLUMNS) */}
          <div className="md:col-span-7 p-[1px] rounded-2xl bg-gradient-to-b from-neutral-800 to-transparent">
            <div className="bg-neutral-950 rounded-[calc(1rem-1px)] p-6 md:p-8 border border-neutral-900/40">
              
              <div className="flex items-center gap-2 mb-6 border-b border-neutral-900 pb-4">
                <Terminal size={14} className="text-blue-400" />
                <h3 className="text-sm font-mono text-neutral-400 uppercase tracking-wider">Send Encrypted Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* INPUT NAMA */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-500 uppercase tracking-wide">Nama / Instansi Perusahaan</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Contoh: HRD PT. Tech Indonesia"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-900/40 border border-neutral-900 text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500/50 text-sm transition-colors"
                  />
                </div>

                {/* INPUT EMAIL */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-500 uppercase tracking-wide">Alamat Email Korespondensi</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="nama@perusahaan.com"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-900/40 border border-neutral-900 text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500/50 text-sm transition-colors"
                  />
                </div>

                {/* INPUT PESAN */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-500 uppercase tracking-wide">Detail Isi Pesan</label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tuliskan tawaran kerja, rincian proyek, atau undangan wawancara di sini..."
                    className="w-full px-4 py-3 rounded-xl bg-neutral-900/40 border border-neutral-900 text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500/50 text-sm transition-colors resize-none"
                  />
                </div>

                {/* BUTTON SUBMIT */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white text-xs font-mono font-semibold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-blue-950/20 flex items-center justify-center gap-2"
                >
                  {isSending ? (
                    <>Processing Transmission...</>
                  ) : (
                    <>
                      <Send size={13} /> Execute Dispatch
                    </>
                  )}
                </button>
              </form>

              {/* NOTIFIKASI SUKSES (ANIMATED OVERLAY) */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4 p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40 text-emerald-400 text-xs flex items-center gap-2.5 font-mono"
                  >
                    <MessageSquare size={14} />
                    <span>STATUS 200: Pesan berhasil terkirim ke antrean sistem! Terima kasih.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}