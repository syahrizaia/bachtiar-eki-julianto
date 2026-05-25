import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, CheckCircle, Cpu, FileText, Network } from "lucide-react";

// Data Detail Proyek Laboratorium & PKL TKJ
const projectsData = [
  {
    id: "vlan-mikrotik",
    title: "Rancang Bangun Jaringan Multi-Department via VLAN",
    category: "Networking",
    period: "Praktik Kerja Lapangan (PKL)",
    description: "Segmentasi jaringan lokal pada kantor instansi untuk memisahkan lalu lintas data antara divisi Staff, Keuangan, dan Guest guna meningkatkan keamanan dan efisiensi manajemen bandwidth.",
    topology: "Internet ➔ Edge Router (MikroTik RB750Gr3) ➔ Managed Switch ➔ VLAN 10 (Staff), VLAN 20 (Finance), VLAN 30 (Guest AP)",
    specs: ["MikroTik RouterOS v7", "Switch Manageable Cisco Catalyst", "Winbox", "DHCP Server pools per VLAN"],
    results: [
      "Isolasi antar-VLAN 100% sukses via Firewall Filter Rules",
      "Penerapan Queue Tree berhasil membatasi bandwidth Guest maksimal 2 Mbps",
      "Log monitoring terpusat aman menggunakan NTP Server waktu riil"
    ]
  },
  {
    id: "proxmox-cloud",
    title: "Mini Data Center Virtualization & Web Stack",
    category: "Server Administration",
    period: "Tugas Akhir / UKK SMK",
    description: "Membangun server lokal tangguh menggunakan metode virtualisasi bare-metal untuk efisiensi perangkat keras, di atasnya berjalan beberapa container service untuk kebutuhan internal sekolah.",
    topology: "Hardware PC/Server ➔ Proxmox VE OS ➔ CT 1 (Nginx Web Server) & CT 2 (MySQL Database Server) ➔ Linux Bridge vmbr0",
    specs: ["Proxmox VE 8.x", "Ubuntu Server Core", "LEMP Stack (Nginx, PHP, MySQL)", "SSH Hardening"],
    results: [
      "Uptime service internal mencapai 99.8% pada saat simulasi ujian",
      "Alokasi RAM dinamis berhasil menghemat resource hardware hingga 40%",
      "Backup otomatis dikonfigurasi harian ke penyimpanan eksternal Samba"
    ]
  },
  {
    id: "vpn-tunnel",
    title: "Secure Site-to-Site Tunneling via EoIP & IPsec",
    category: "Network Security",
    period: "Lab Mandiri",
    description: "Menghubungkan dua jaringan lokal tempat yang berbeda secara geografis agar dapat saling berkomunikasi melalui jalur internet publik dengan enkripsi data yang aman.",
    topology: "Site A (LAN 192.168.1.0/24) ➔ Router A 🏢 ⚡ Tunnel EoIP + IPsec (Internet) ⚡ 🏢 Router B ➔ Site B (LAN 192.168.2.0/24)",
    specs: ["2x MikroTik RB951Ui", "EoIP Tunneling", "IPsec Proposal (AES-256)", "Ping Monitoring Tools"],
    results: [
      "Kedua segmen LAN berbeda lokasi sukses melakukan file sharing tanpa kendala IP",
      "Paket data terenkripsi penuh saat dianalisis menggunakan Wireshark",
      "Failover otomatis aktif jika jalur internet utama mengalami gangguan"
    ]
  }
];

export default function ProyekPage() {
  const [selectedProject, setSelectedProject] = useState(projectsData[0].id);

  const activeProject = projectsData.find((p) => p.id === selectedProject) || projectsData[0];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-blue-500/30 font-sans relative overflow-x-hidden pt-28 pb-20">
      
      {/* BACKGROUND BLUR */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-14 space-y-3">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">
            / Deployment & Case Studies
          </span>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Dokumentasi <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Proyek & Lab</span>
          </h1>
          <p className="text-neutral-400 text-sm md:text-base max-w-2xl font-light leading-relaxed">
            Kumpulan blueprint infrastruktur jaringan, konfigurasi server, dan studi kasus teknis yang telah diimplementasikan dalam skala laboratorium maupun industri.
          </p>
        </div>

        {/* LAYOUT SHOWCASE */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* SISI KIRI: DAFTAR PROYEK (LIST SELECTOR) */}
          <div className="md:col-span-5 space-y-3">
            <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase px-2">
              Pilih Dokumen Lab:
            </span>
            
            {projectsData.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project.id)}
                className={`w-full p-5 rounded-2xl text-left border transition-all duration-300 relative block group ${
                  selectedProject === project.id
                    ? "bg-neutral-900/60 border-neutral-800 shadow-xl"
                    : "bg-transparent border-transparent hover:bg-neutral-900/20"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md border tracking-wide uppercase ${
                      selectedProject === project.id
                        ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                        : "bg-neutral-900 border-neutral-800 text-neutral-500"
                    }`}>
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-500">{project.period}</span>
                  </div>
                  <h3 className={`text-base font-semibold leading-snug transition-colors ${
                    selectedProject === project.id ? "text-white" : "text-neutral-400 group-hover:text-neutral-200"
                  }`}>
                    {project.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          {/* SISI KANAN: SPESIFIKASI DAN REPORT (LAB BENCH) */}
          <div className="md:col-span-7 p-[1px] rounded-2xl bg-gradient-to-b from-neutral-800 to-transparent shadow-2xl">
            <div className="bg-neutral-950/90 rounded-[calc(1rem-1px)] p-6 md:p-8 backdrop-blur-xl border border-neutral-900/40">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* RINGKASAN DESKRIPSI */}
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-white tracking-tight">{activeProject.title}</h2>
                    <p className="text-neutral-400 text-xs md:text-sm font-light leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* VISUALISASI JALUR TOPOLOGI LOGIS */}
                  <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-900 space-y-2.5">
                    <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Network size={12} /> Logical Topology Mapping
                    </h4>
                    <p className="text-xs font-mono text-neutral-300 leading-relaxed bg-neutral-950 p-3 rounded-lg border border-neutral-800/60 overflow-x-auto whitespace-pre-wrap">
                      {activeProject.topology}
                    </p>
                  </div>

                  {/* SPESIFIKASI INFRASTRUKTUR */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Cpu size={12} /> Hardware & Software Provisioning
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.specs.map((spec, index) => (
                        <span 
                          key={index} 
                          className="text-[11px] px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300 font-mono"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* HASIL PARAMETER UJI */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Activity size={12} /> Verification & Performance Metrics
                    </h4>
                    <div className="space-y-2">
                      {activeProject.results.map((result, index) => (
                        <div key={index} className="flex items-start gap-2.5 text-xs md:text-sm font-light text-neutral-300">
                          <CheckCircle size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* FOOTER ACTION */}
                  <div className="pt-4 border-t border-neutral-900 flex justify-end gap-3">
                    <a 
                      href="#" 
                      className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors"
                    >
                      <FileText size={13} /> Berkas Lap. PDF
                    </a>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}