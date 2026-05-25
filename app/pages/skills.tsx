import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, CheckCircle2, Cpu, Layers, Network, Server, ShieldAlert, Terminal } from "lucide-react";

// Data Detail Kompetensi TKJ
const skillCategories = [
  {
    id: "networking",
    title: "Infrastructure & Networking",
    icon: Network,
    shortDesc: "Perancangan topologi, routing dinamis, dan pengelolaan distribusi bandwidth.",
    level: "90%",
    status: "Advanced",
    coreTech: ["MikroTik RouterOS", "Cisco IOS", "Ubiquiti Unifi", "VLAN/Trunking"],
    labs: [
      "Konfigurasi Routing Statis & Dinamis (OSPF, RIP)",
      "Manajemen Bandwidth via Queue Tree & Simple Queue",
      "Wireless Hotspot Deployment + User Manager / Radius Server",
      "Site-to-Site VPN menggunakan PPTP / L2TP / EoIP"
    ]
  },
  {
    id: "server",
    title: "Server Administration",
    icon: Server,
    shortDesc: "Infrastruktur server berbasis Linux untuk komputasi internal dan awan.",
    level: "85%",
    status: "Proficient",
    coreTech: ["Ubuntu/Debian Server", "Proxmox VE", "Nginx & Apache", "Docker Basics"],
    labs: [
      "Setup Web Server (LEMP/LAMP Stack) + SSL Let's Encrypt",
      "Konfigurasi DNS Server (Bind9) & Mail Server (Postfix)",
      "Virtualisasi Data Center menggunakan Proxmox VE Container",
      "Sistem Penyimpanan Terpusat via Samba & FTP Server"
    ]
  },
  {
    id: "security",
    title: "Network Security & Monitoring",
    icon: ShieldAlert,
    shortDesc: "Pengamanan lalu lintas data dari ancaman luar serta analisis paket data.",
    level: "80%",
    status: "Intermediate",
    coreTech: ["MikroTik Firewall", "Wireshark", "Zabbix / Ntopng", "Port Security"],
    labs: [
      "Implementasi Firewall Filter Rules, NAT, & Mangle",
      "Analisis Kebocoran Data & Serangan DDOS via Wireshark",
      "Setup Monitoring Jaringan Terpusat dengan Mikrotik The Dude / Zabbix",
      "Keamanan Akses Jaringan (Port Security & Mac Filtering)"
    ]
  }
];

export default function KeahlianPage() {
  const [activeTab, setActiveTab] = useState("networking");

  const currentSkill = skillCategories.find((s) => s.id === activeTab) || skillCategories[0];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-blue-500/30 font-sans relative overflow-x-hidden pt-28 pb-20">
      
      {/* --- BACKGROUND DECORATION --- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-blue-950/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-cyan-950/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* HEADER HALAMAN */}
        <div className="mb-16 space-y-3 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">
            / Technical Matrix Dashboard
          </span>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Peta Kompetensi & <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Keahlian Teknis</span>
          </h1>
          <p className="text-neutral-400 text-sm md:text-base max-w-2xl font-light leading-relaxed">
            Daftar kapabilitas operasional yang disusun berdasarkan kurikulum SMK TKJ mutakhir dan standar sertifikasi industri industri (MTCNA / CCNA).
          </p>
        </div>

        {/* DASHBOARD GRID INTERAKTIF */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* SISI KIRI: TAB SELECTOR (30% WIDTH) */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase px-2">
              Pilih Spektrum Keahlian:
            </span>
            {skillCategories.map((skill) => {
              const IconComponent = skill.icon;
              const isActive = activeTab === skill.id;
              
              return (
                <button
                  key={skill.id}
                  onClick={() => setActiveTab(skill.id)}
                  className={`w-full p-4 rounded-xl text-left border transition-all duration-300 relative group flex items-start gap-4 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-950/40 to-neutral-900/40 border-blue-500/40 shadow-lg shadow-blue-950/20"
                      : "bg-neutral-900/20 border-neutral-900 hover:border-neutral-800 hover:bg-neutral-900/40"
                  }`}
                >
                  {/* Indicator Line Aktif */}
                  {isActive && (
                    <motion.div
                      layoutId="active-skill-indicator"
                      className="absolute left-0 top-3 bottom-3 w-[3px] bg-blue-400 rounded-r-md"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}

                  <div className={`p-2.5 rounded-lg border shrink-0 transition-colors ${
                    isActive 
                      ? "bg-blue-600/10 border-blue-400/30 text-blue-400" 
                      : "bg-neutral-950 border-neutral-800 text-neutral-400 group-hover:text-neutral-200"
                  }`}>
                    <IconComponent size={18} />
                  </div>

                  <div className="space-y-1 min-w-0">
                    <h3 className={`text-sm font-semibold truncate ${isActive ? "text-white" : "text-neutral-300"}`}>
                      {skill.title}
                    </h3>
                    <p className="text-xs text-neutral-500 line-clamp-1 font-light">
                      {skill.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* SISI KANAN: WORKBENCH VIEW (70% WIDTH) */}
          <div className="md:col-span-8 p-[1px] rounded-2xl bg-gradient-to-b from-neutral-800 to-transparent">
            <div className="bg-neutral-950/90 rounded-[calc(1rem-1px)] p-6 md:p-8 backdrop-blur-xl border border-neutral-900/50 min-h-[450px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSkill.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {/* BARIS ATAS: INDIKATOR LEVEL */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-900">
                    <div>
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Activity size={16} className="text-blue-400" />
                        {currentSkill.title}
                      </h2>
                      <p className="text-xs font-mono text-neutral-500 mt-0.5">Status: {currentSkill.status}</p>
                    </div>

                    {/* Progress Ring / Metric */}
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-xs font-mono text-neutral-500 block">Tingkat Penguasaan</span>
                        <span className="text-sm font-bold text-white">{currentSkill.level}</span>
                      </div>
                      <div className="w-16 h-2 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: currentSkill.level }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* MATRIKS TEKNOLOGI / PERANGKAT */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                      <Cpu size={12} /> Technology Stack & Ecosystem
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentSkill.coreTech.map((tech, idx) => (
                        <span 
                          key={idx}
                          className="text-xs px-3 py-1 rounded-md bg-neutral-900 text-neutral-300 border border-neutral-800 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* DAFTAR IMPLEMENTASI LABORATORIUM / PKL */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono text-blue-400 uppercase tracking-wider flex items-center gap-2">
                      <Terminal size={12} /> Log Praktikum & Pembuktian Riil
                    </h4>
                    <div className="grid gap-2.5">
                      {currentSkill.labs.map((lab, idx) => (
                        <div 
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-900/30 border border-neutral-900/60 hover:border-neutral-800 transition-colors"
                        >
                          <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                          <p className="text-neutral-300 text-xs md:text-sm font-light leading-relaxed">
                            {lab}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

              {/* BARIS BAWAH: FOOTER VERIFIKASI */}
              <div className="mt-8 pt-4 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-neutral-500">
                <span className="flex items-center gap-1.5">
                  <Layers size={12} />
                  Simulasi Topologi Teruji di Cisco Packet Tracer & GNS3
                </span>
                <span className="text-blue-500/80">
                  Ready Deployment ➔
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}