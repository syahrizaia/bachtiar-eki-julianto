import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Terminal, 
  Server, 
  Cpu, 
  Network, 
  ShieldCheck, 
  Globe, 
  ArrowUpRight, 
  ChevronRight, 
  Layers, 
  Mail, 
  // Github, 
  // Linkedin,
  CheckCircle2,
  ExternalLink
} from "lucide-react";

// 1. Data Core Skills (Spesialisasi TKJ)
const tkjSkills = [
  { 
    icon: Network, 
    title: "Network Configuration", 
    desc: "Routing & Switching (MikroTik/Cisco), VLAN, NAT, DHCP, dan manajemen bandwidth.",
    badge: "CCNA / MTCNA Level"
  },
  { 
    icon: Server, 
    title: "Server Administration", 
    desc: "Konfigurasi Linux/Windows Server, Web Server (Nginx/Apache), DNS, dan Virtualisasi (Proxmox).",
    badge: "Linux OS"
  },
  { 
    icon: ShieldCheck, 
    title: "Network Security", 
    desc: "Implementasi Firewall, Port Security, monitoring jaringan via Wireshark, dan manajemen hak akses.",
    badge: "Security"
  },
  { 
    icon: Cpu, 
    title: "Hardware & Troubleshooting", 
    desc: "Perakitan PC, instalasi kabel UTP/FO, crimping, dan analisis kerusakan perangkat keras jaringan.",
    badge: "Physical Infra"
  }
];

// 2. Data Proyek / Praktik Kerja Lapangan (PKL)
const projects = [
  {
    id: 1,
    title: "Rancang Bangun Infrastruktur Jaringan Wi-Fi Kantor",
    category: "Networking",
    desc: "Mendesain topologi jaringan menggunakan MikroTik, membagi jaringan tamu dan staf via VLAN, serta membatasi limit bandwidth menggunakan Queue Tree.",
    tags: ["MikroTik", "VLAN", "Winbox", "Bandwidth Management"]
  },
  {
    id: 2,
    title: "Implementasi Web Server & DNS lokal di Ubuntu Server",
    category: "Server",
    desc: "Membangun server lokal berbasis Ubuntu untuk kebutuhan internal sekolah, mengonfigurasi Bind9 (DNS), dan mengamankan akses menggunakan SSH key.",
    tags: ["Ubuntu Server", "Nginx", "Bind9", "SSH Security"]
  }
];

export default function LandingPage() {
  const [terminalOpen, setTerminalOpen] = useState(true);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-blue-500/30 font-sans relative overflow-x-hidden pt-10 lg:pt-0">
      
      {/* --- ANIMATED AMBIENT BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Glow Blue Aura */}
        <motion.div 
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.2, 0.35, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[160px]"
        />
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[140px]"
        />

        {/* Tech Matrix-like Fine Grid Lines */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 md:py-32">
        
        {/* ========================================= */}
        {/* 1. HERO SECTION & INTERACTIVE TERMINAL   */}
        {/* ========================================= */}
        <section className="grid md:grid-cols-12 gap-12 items-center mb-32">
          
          {/* Teks Hero Utama */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-mono tracking-wide">
              <Terminal size={14} className="animate-pulse" />
              <span>system.status: ready_to_work</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-tight">
              Membangun Fondasi <br />
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Jaringan Digital</span> yang Handal.
            </h1>
            
            <p className="text-neutral-400 text-base md:text-lg max-w-xl leading-relaxed font-light">
              Halo, saya lulusan baru SMK jurusan <span className="text-white font-medium">Teknik Komputer & Jaringan</span>. Fokus pada manajemen server, konfigurasi perangkat jaringan, dan pemecahan masalah infrastruktur IT.
            </p>
            
            <div className="pt-2 flex flex-wrap gap-4">
              <motion.a 
                whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(59,130,246,0.2)" }}
                whileTap={{ scale: 0.98 }}
                href="/contact"
                className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold text-sm rounded-xl flex items-center gap-2 transition-all shadow-md shadow-blue-950/40"
              >
                Hubungi Saya <ChevronRight size={16} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.03, borderColor: "rgba(255,255,255,0.3)" }}
                whileTap={{ scale: 0.98 }}
                href="/projects"
                className="px-6 py-3.5 bg-neutral-900/60 border border-neutral-800 text-neutral-300 hover:text-white font-medium text-sm rounded-xl transition-all"
              >
                Lihat Lab & Proyek
              </motion.a>
            </div>
          </motion.div>

          {/* Terminal Mockup Interaktif */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-5 w-full"
          >
            <div className="w-full rounded-2xl border border-neutral-800 bg-neutral-900/80 backdrop-blur-md overflow-hidden shadow-2xl">
              {/* Header Terminal */}
              <div className="flex items-center justify-between px-4 py-3 bg-neutral-900 border-b border-neutral-800/60">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-[11px] font-mono text-neutral-500 select-none">root@fresh-grad-tkj:~</span>
                <div className="w-10" />
              </div>
              
              {/* Isi Terminal */}
              <div className="p-5 font-mono text-xs space-y-2.5 text-neutral-300">
                <p className="text-neutral-500"># cat skills_info.json</p>
                <div>
                  <p className="text-blue-400">{"{"}</p>
                  <p className="pl-4"><span className="text-cyan-400">"nama"</span>: "Fresh Graduate SMK",</p>
                  <p className="pl-4"><span className="text-cyan-400">"jurusan"</span>: "Teknik Komputer Jaringan",</p>
                  <p className="pl-4"><span className="text-cyan-400">"keahlian"</span>: ["MikroTik", "Linux", "Cisco"],</p>
                  <p className="pl-4"><span className="text-cyan-400">"status"</span>: "Mencari Kerja / Magang"</p>
                  <p className="text-blue-400">{"}"}</p>
                </div>
                <div className="pt-2 border-t border-neutral-800/80 flex items-center gap-2">
                  <span className="text-emerald-400">ping -c 3 opportunity</span>
                  <span className="w-1.5 h-3.5 bg-blue-400 animate-pulse inline-block" />
                </div>
                <p className="text-neutral-500 text-[10px]">64 bytes from hr_recruiter: icmp_seq=1 ttl=64 time=0.04 ms</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ========================================= */}
        {/* 2. CORE SKILLS AREA (BENTO LIST)          */}
        {/* ========================================= */}
        <section id="skills" className="mb-32">
          <div className="mb-12">
            <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">/ Core Capabilities</span>
            <h2 className="text-2xl md:text-3xl font-light text-white mt-1">
              Kompetensi & <span className="font-semibold text-blue-400">Keahlian TKJ</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {tkjSkills.map((skill, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, borderColor: "rgba(59,130,246,0.3)", backgroundColor: "rgba(10,10,10,0.6)" }}
                className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-900 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-950/40 border border-blue-900/30 flex items-center justify-center text-blue-400 mb-4 shadow-inner">
                    <skill.icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{skill.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed font-light">{skill.desc}</p>
                </div>
                
                <div className="mt-5 pt-3 border-t border-neutral-800/40 flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-500">Standard</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-300 font-mono">{skill.badge}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ========================================= */}
        {/* 3. PRACTICAL LABS / PROJECTS              */}
        {/* ========================================= */}
        <section id="projects" className="mb-32">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">/ Hands-on Practice</span>
              <h2 className="text-2xl md:text-3xl font-light text-white mt-1">
                Portofolio <span className="font-semibold text-cyan-400">Laboratorium & PKL</span>
              </h2>
            </div>
            <p className="text-xs font-mono text-neutral-500">Hasil implementasi topologi jaringan riil & simulasi</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-gradient-to-b from-neutral-900 to-neutral-950 border border-neutral-900 flex flex-col justify-between group hover:border-neutral-800 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-neutral-800 border border-neutral-700 text-neutral-400 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <Layers size={14} className="text-neutral-700 group-hover:text-blue-400 transition-colors" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-neutral-400 text-xs md:text-sm font-light leading-relaxed mb-6">
                    {project.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] px-2 py-0.5 rounded-md bg-neutral-950 text-neutral-400 border border-neutral-800 font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ========================================= */}
        {/* 4. CONTACT / LEAD CONNECT SECTION         */}
        {/* ========================================= */}
        <section id="contact" className="relative p-[1px] rounded-2xl bg-gradient-to-b from-neutral-800 to-transparent overflow-hidden">
          <div className="bg-neutral-950 rounded-[calc(1rem-1px)] p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center justify-between relative z-10">
            
            <div className="space-y-4 max-w-md text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-light text-white">
                Siap Berkontribusi di <span className="font-semibold text-blue-400">Tim IT Anda</span>
              </h2>
              <p className="text-neutral-400 text-sm font-light leading-relaxed">
                Saya mencari kesempatan kerja sebagai Junior Network Administrator, IT Support, atau Helpdesk. Mari diskusikan bagaimana dasar keahlian siber saya bisa mendukung operasional harian perusahaan Anda.
              </p>
              
              {/* Sosial Media Mini / Kontak Hubung */}
              <div className="pt-2 flex justify-center md:justify-start gap-4 text-neutral-500">
                <motion.a whileHover={{ scale: 1.1, color: "#fff" }} href="mailto:npc.operpower@gmail.com" className="transition-colors"><Mail size={18} /></motion.a>
                <motion.a whileHover={{ scale: 1.1, color: "#fff" }} href="#" className="transition-colors">Linkedin</motion.a>
                <motion.a whileHover={{ scale: 1.1, color: "#fff" }} href="#" className="transition-colors">Github</motion.a>
                {/* <motion.a whileHover={{ scale: 1.1, color: "#fff" }} href="#" className="transition-colors"><Linkedin size={18} /></motion.a>
                <motion.a whileHover={{ scale: 1.1, color: "#fff" }} href="#" className="transition-colors"><Github size={18} /></motion.a> */}
              </div>
            </div>

            {/* Tombol Ajakan Aksi Langsung */}
            <div className="w-full md:w-auto flex flex-col gap-3 shrink-0">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:npc.operpower@gmail.com"
                className="px-6 py-3.5 bg-white text-neutral-950 font-semibold text-sm rounded-xl text-center flex items-center justify-center gap-2"
              >
                Kirim Email Penawaran <ArrowUpRight size={16} />
              </motion.a>
              <p className="text-[10px] text-center text-neutral-500 font-mono">Respon cepat dalam waktu 1x24 jam</p>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}