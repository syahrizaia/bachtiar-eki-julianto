import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, Heart, MapPin, Terminal, User } from "lucide-react";

const personalInfo = [
  { icon: User, label: "Nama Lengkap", value: "Bachtiar Eki Julianto" },
  { icon: GraduationCap, label: "Pendidikan", value: "SMK Teknik Komputer & Jaringan" },
  { icon: MapPin, label: "Lokasi", value: "Indonesia" },
  { icon: Calendar, label: "Status Kerja", value: "Tersedia untuk Kerja / Magang" },
];

const milestones = [
  {
    year: "2024 - 2026",
    title: "SMK Jurusan Teknik Komputer & Jaringan",
    institution: "Fokus Akademi & Praktikum",
    desc: "Mempelajari arsitektur jaringan Cisco/MikroTik, administrasi sistem Linux Server, keamanan siber dasar, serta troubleshooting perangkat keras."
  },
  {
    year: "2025 (3 Bulan)",
    title: "IT Support & Network Technician Intern",
    institution: "PT. Jaringan Nusantara (Lokasi PKL)",
    desc: "Membantu optimalisasi jaringan lokal kantor, melakukan crimping & instalasi kabel serat optik (FO), konfigurasi access point, serta menangani keluhan teknis staf pengguna."
  }
];

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-blue-500/30 font-sans relative overflow-x-hidden pt-28 pb-20">
      
      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[-5%] w-[500px] h-[500px] bg-blue-950/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-cyan-950/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-14 space-y-3">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">
            / Identity & Background
          </span>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Tentang <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Diri Saya</span>
          </h1>
        </div>

        {/* PROFIL GRID */}
        <div className="grid md:grid-cols-12 gap-8 items-start mb-20">
          
          {/* KIRI: BIO BRIEF & PERSONAL METRICS (7 COLUMNS) */}
          <div className="md:col-span-7 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-2xl bg-neutral-900/30 border border-neutral-900 space-y-4"
            >
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Terminal size={16} className="text-blue-400" /> Professional Summary
              </h3>
              <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed">
                Saya adalah seorang lulusan baru (*fresh graduate*) SMK kompetensi keahlian **Teknik Komputer dan Jaringan**. Memiliki ketertarikan mendalam pada manajemen infrastruktur jaringan komputer, otomatisasi server berbasis Linux, dan pemeliharaan perangkat keras teknologi informasi.
              </p>
              <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed">
                Disiplin, terbiasa bekerja dengan metode komputasi berbasis teks (*CLI*), serta memiliki kemampuan analisis pemecahan masalah (*troubleshooting*) logika yang terasah melalui berbagai simulasi laboratorium dan pengalaman Praktik Kerja Lapangan.
              </p>
            </motion.div>

            {/* METADATA INFORMASI */}
            <div className="grid sm:grid-cols-2 gap-4">
              {personalInfo.map((info, idx) => {
                const IconComponent = info.icon;
                return (
                  <div key={idx} className="p-4 rounded-xl bg-neutral-900/10 border border-neutral-900/60 flex items-center gap-3.5">
                    <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-blue-400 shrink-0">
                      <IconComponent size={16} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-neutral-500 block uppercase tracking-wider">{info.label}</span>
                      <span className="text-xs md:text-sm font-medium text-neutral-200 truncate block">{info.value}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* KANAN: MINDSET & MINAT (5 COLUMNS) */}
          <div className="md:col-span-5 p-[1px] rounded-2xl bg-gradient-to-b from-neutral-800 to-transparent">
            <div className="bg-neutral-950 rounded-[calc(1rem-1px)] p-6 md:p-7 border border-neutral-900/40 space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <Heart size={15} className="text-rose-500" /> Core Interest / Minat
                </h3>
                <p className="text-xs text-neutral-500 font-mono">Bidang yang ingin saya tekuni lebih dalam:</p>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-neutral-900/40 border border-neutral-900 text-xs">
                  <span className="font-semibold text-blue-400 block mb-0.5">Network Engineering</span>
                  <p className="text-neutral-400 font-light leading-relaxed">Otomatisasi konfigurasi switch/router besar dan arsitektur topologi data center.</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-900/40 border border-neutral-900 text-xs">
                  <span className="font-semibold text-cyan-400 block mb-0.5">Linux Sysadmin & Cloud</span>
                  <p className="text-neutral-400 font-light leading-relaxed">Eksplorasi virtualisasi, Docker container, dan arsitektur server komputasi awan.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIWAYAT PENDIDIKAN & REKAM JEJAK (TIMELINE) */}
        <section className="space-y-8">
          <div className="space-y-1">
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">/ Track Record</span>
            <h2 className="text-xl md:text-2xl font-light text-white">Riwayat Edukasi & Pengalaman</h2>
          </div>

          <div className="relative border-l border-neutral-900 pl-6 ml-2 space-y-10">
            {milestones.map((milestone, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Node Titik di Garis Timeline */}
                <div className="absolute -left-[31px] top-1.5 w-2 h-2 rounded-full bg-neutral-800 border border-neutral-900 group-hover:bg-blue-500 group-hover:border-blue-400 transition-colors" />
                
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-mono text-blue-400 bg-blue-950/30 border border-blue-900/40 px-2 py-0.5 rounded">
                      {milestone.year}
                    </span>
                    <span className="text-neutral-500 font-medium flex items-center gap-1">
                      <Award size={12} /> {milestone.institution}
                    </span>
                  </div>
                  
                  <h3 className="text-base font-semibold text-white group-hover:text-neutral-200 transition-colors">
                    {milestone.title}
                  </h3>
                  
                  <p className="text-neutral-400 text-xs md:text-sm font-light leading-relaxed max-w-3xl">
                    {milestone.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}