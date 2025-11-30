import React, { useState } from 'react';
import {
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Menu,
  BookOpen,
  School,
  ShieldCheck,
  Users,
  Star,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  MessageCircle,
  Calendar,
  BadgeCheck,
  Menu as MenuIcon,
  Grid,
  FileText,
  MessageSquare,
  User,
  PhoneCall
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const Overview: React.FC = () => {
  const [activeFaqTab, setActiveFaqTab] = useState<'sd' | 'pondok'>('sd');

  // State for collapsible sections - changed to single active section string for accordion behavior
  const [activeSection, setActiveSection] = useState<'lingkungan' | 'fasilitas' | 'pembinaan' | null>('lingkungan');

  const toggleSection = (section: 'lingkungan' | 'fasilitas' | 'pembinaan') => {
    setActiveSection(prev => (prev === section ? null : section));
  };

  const teachers = [
    {
      name: "Ustadz H. Abdullah, Lc. MA",
      role: "Pimpinan Pesantren",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAM5LD___amT-7SQzvbKej-_FE0hxvLeYCQNZ_nnETcJdMD83tcpE68vda8Whr7-SSdsI9xicpdkvSjeOU7OYcKr1fSNPyBiw-FKDU3oCTKG62utxcp11dOOqgiFhB9-hsuuudHut_Lcs3UzemgmuzBQD52cu4KzalwcvN9tB5H46m9S5Rew9ITjqLg4gkS8sRm6u1nat_0n4279bQ89fwRzruahQKP9obOON3fpgPa_Q5ay004H_z-XYe98y8hQeLTpMRAG17gUjvW"
    },
    {
      name: "Ustadzah Fatimah Azzahra",
      role: "Kepala Pengasuhan Putri",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAy1Uyn-vJjptG0vUBAPXs76eY9z9WRRt9zTE_rPy4te80dyO77zdv0L-ZQ8AuKPPQiYeE7Y2Sk8-WqCYFPQi_wbDEBgAcJf_d-51fI2r_sDHxsupu7HHjowhDYnv-GM39CtLNOR8BnrjQypMlu6Cn1zKlXIihhNkdkM5UzNFzqaP4IHRYDcwNOQWLzE1pkthiO8r0cEgPizwGWC11cM-BXKoDtXvIqhhSXc9mpjfe3LGuMM_7kX8e9ws2Ngd8nz4sZewhteTBWk4Je"
    },
    {
      name: "Ustadz Ahmad Zaki, S.Pd",
      role: "Kepala Sekolah SD",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwN1HMYzNmuJwyiYixNITUD9LApwI1EcpgzyWwLzS3hD7OimjHR2P3UEcVop0QqtCsNYf4atZL8V3WKSV-H65TkTf7XwCIpqXxAvLKYcOO35B7ruz1Z5NG2OiqKmdiqhhnp5M4h5ST8iSj3XxcrsIXVMs2-aabw0zZLkXZfsEVTSbRmnQ9OccJBUowYx6pYrUHAYQiT-UAHmk9aV4P5moiC5lNwhzw1F2933MQjnZSiMTufLBkKdtUVJvgl1YswGbst3Yeedir4W-H"
    },
    {
      name: "Ustadzah Siti Aminah",
      role: "Koordinator Tahfidz Putri",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwsku4Ry2ioRlREXhtuMQp49ic4kAkiGrO8bq2XZTh1wtJN_Igx3XWBmaeMTEwqJlIIso2x1rNRPnLgkAonb49i5AzIBHhkXfk8UlTrGyf4rv19PFQgx3nWgxR-DcJnRvTv4DiaFxUK5fEyfYa0zPjyBbrXEXEMDwrEOz3pFKrhwZX82Eke9P-Tw6MBpgKZdTsJCXeRn0QQMTk5G6AL5flVIyjQOr5a3SW7lyGm1p8GOpiy99XRL3ieOMFUO37sjbkmYuNSCPQVAkr"
    },
    {
      name: "Ustadzah Rina M.",
      role: "Guru Bahasa Arab",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByhVgCINABL6EzLalTitnIHbxMWs1IHh3H0NbSl21nj6ZJ974MwpoNOyOGsKTKc6YPA73PGshDkZyBlGSYZeBO54pN_WzYlA1aquo36rV0qA5g00TUD88k8xxTr91Wm6cfbkgJz4TBt5WQL4GQEGsD3T5zmG3bmqu1OIXpWu5QOJr4jiFNZTWxTwT0heEF8dl0P-Q-XRr_i-t0Gh2VZFzV3P6rWiSs-Jh_zN72oARwNG4ZE8VgPPyn1ia6gx0vPVM-A7R-1dig04t3"
    }
  ];

  const faqs = {
    sd: [
      { q: "Berapa jam sekolah untuk SD Tahfidz?", a: "Jam sekolah disesuaikan dengan kurikulum fullday school, biasanya dari pagi hingga sore hari untuk mengoptimalkan pembelajaran akademik dan tahfidz." },
      { q: "Apakah disediakan makan siang?", a: "Ya, kami menyediakan makan siang yang sehat dan halal bagi seluruh siswa SD Tahfidz." },
      { q: "Bagaimana target hafalannya?", a: "Target hafalan disesuaikan per jenjang kelas, dengan fokus pada kualitas hafalan (mutqin) dan pemahaman adab." },
      { q: "Apakah ada pelajaran umum?", a: "Tentu, kami memadukan kurikulum nasional (pelajaran umum) dengan kurikulum diniyah dan tahfidz secara seimbang." }
    ],
    pondok: [
      { q: "Apakah boleh membawa HP?", a: "Santriwati dilarang membawa HP, Laptop, atau alat elektronik lainnya. Komunikasi dengan orang tua dilakukan melalui telepon asrama pada jadwal yang ditentukan." },
      { q: "Berapa kali jadwal kepulangan?", a: "Perizinan pulang diberikan satu kali setiap bulan (Sabtu-Ahad pekan ke-4) atau saat libur semester." },
      { q: "Bagaimana fasilitas kamarnya?", a: "Satu kamar dihuni oleh 6-8 santriwati dengan ranjang bertingkat, lemari pribadi, dan pendingin ruangan (AC/Kipas)." },
      { q: "Apakah menerima pindahan?", a: "Kami menerima pindahan dengan syarat lulus tes kemampuan dasar Al-Qur'an dan akademik, serta ketersediaan kuota kamar." }
    ]
  };

  return (
    <div className="w-full bg-background-light dark:bg-background-dark font-body text-slate-800 dark:text-slate-200">

      {/* Floating Sidebar (Hidden on mobile, visible on desktop) */}
      <aside className="fixed top-1/2 -translate-y-1/2 left-4 z-40 hidden lg:block">
        <div className="flex flex-col items-center gap-4 bg-white dark:bg-slate-900 p-2 rounded-full shadow-lg border border-slate-200 dark:border-slate-800">
          {[
            { icon: <Grid size={20} />, label: "Profil" },
            { icon: <LayoutGrid size={20} />, label: "Lingkungan" },
            { icon: <FileText size={20} />, label: "Fasilitas" },
            { icon: <MessageSquare size={20} />, label: "Pembinaan" },
            { icon: <Calendar size={20} />, label: "Kolaborasi" },
            { icon: <User size={20} />, label: "Guru" },
            { icon: <School size={20} />, label: "FAQ" },
            { icon: <PhoneCall size={20} />, label: "Kontak" },
          ].map((item, idx) => (
            <button key={idx} className="p-2 rounded-full text-slate-400 hover:bg-primary-light/30 hover:text-primary-dark transition-colors" title={item.label}>
              {item.icon}
            </button>
          ))}
        </div>
      </aside>

      {/* Floating Chat Button */}
      <button className="fixed bottom-8 right-8 z-40 bg-primary-dark text-white p-4 rounded-full shadow-lg hover:bg-primary-dark/80 transition-transform hover:scale-105">
        <MessageCircle size={28} />
      </button>

      {/* Hero Section */}
      <header className="bg-primary-dark text-white pt-24 pb-32 px-6 text-center">
        <div className="container mx-auto">
          <a href="#" className="inline-block bg-primary-light/20 text-primary-light border border-primary-light px-4 py-1 rounded-full text-sm mb-6 hover:bg-primary-light/30 transition-colors">
            Tentang Khoiru Ummah
          </a>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 leading-tight">
            Membina Generasi Qur'ani dari SD Tahfidz hingga Pondok Putri
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300 font-light leading-relaxed">
            Khoiru Ummah adalah lembaga pendidikan Islam yang memadukan kurikulum nasional dengan penguatan tahfidz dan pembinaan karakter, menaungi jenjang SD Tahfidz, SMP Pondok Putri, dan SMA Pondok Putri dalam satu kesatuan visi.
          </p>
        </div>
      </header>

      <main className="-mt-20 relative z-20 pb-20">
        <div className="container mx-auto px-4 md:px-6 space-y-12">

          {/* Profil Lembaga */}
          <section id="profil">
            <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4 text-primary-dark dark:text-primary-light">Profil Lembaga & Legalitas</h2>
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="md:col-span-2">
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    Khoiru Ummah adalah lembaga pendidikan yang berfokus pada pembinaan generasi Qur'ani sejak usia sekolah dasar hingga remaja putri. Lembaga ini berada di bawah naungan <strong className="text-slate-900 dark:text-white">Yayasan Pendidikan Islam Khoiru Ummah Semarang</strong> dengan izin operasional resmi serta pengawasan yang jelas dari pihak terkait.
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Sejak awal berdiri pada tahun 2012, Khoiru Ummah hadir untuk menjawab kebutuhan orang tua yang menginginkan lingkungan belajar yang islami, terarah, dan tetap memperhatikan prestasi akademik. Melalui kombinasi sekolah formal dan program kepesantrenan, lembaga ini membina siswa dan santri agar dekat dengan Al-Qur'an, berakhlak mulia, dan siap berkontribusi di masyarakat.
                  </p>
                  <div className="mt-8 bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                    <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">Posisi Lembaga dalam Satu Kalimat</h3>
                    <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                      <li className="flex items-start"><Sparkles className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Berorientasi pada pendidikan Qur'ani dan pembinaan karakter.</li>
                      <li className="flex items-start"><Sparkles className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Menggabungkan kurikulum nasional dengan penguatan tahfidz dan diniyah.</li>
                      <li className="flex items-start"><Sparkles className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Menyediakan jenjang SD Tahfidz, SMP Pondok Putri, dan SMA Pondok Putri dalam satu visi pendidikan.</li>
                    </ul>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-primary-light/10 text-slate-900 dark:text-white p-6 rounded-xl border border-primary-light/30">
                    <h3 className="font-bold text-lg mb-3 text-primary-dark dark:text-primary-light">Ringkasan Legalitas</h3>
                    <ul className="space-y-2 text-sm list-disc list-inside text-slate-600 dark:text-slate-400">
                      <li>Bernaung di bawah Yayasan Pendidikan Islam Khoiru Ummah Semarang.</li>
                      <li>Memiliki izin operasional resmi dari instansi terkait.</li>
                      <li>Terdaftar sebagai lembaga pendidikan Islam berbasis tahfidz.</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                    <h3 className="font-bold text-lg mb-3">Akreditasi & Kemitraan</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Informasi akreditasi dapat ditampilkan ketika data resmi telah tersedia, misalnya:</p>
                    <ul className="space-y-2 text-sm list-disc list-inside text-slate-600 dark:text-slate-400">
                      <li>Status akreditasi SD Tahfidz.</li>
                      <li>Status akreditasi SMP Pondok Putri.</li>
                      <li>Status akreditasi SMA Pondok Putri.</li>
                      <li>Kerja sama dengan lembaga atau mitra pendidikan lainnya.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="space-y-6 max-w-5xl mx-auto">

            {/* Lingkungan & Suasana Belajar (Collapsible) */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 overflow-hidden">
              <button
                onClick={() => toggleSection('lingkungan')}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center">
                  <Users className="text-primary-dark dark:text-primary-light h-8 w-8 mr-4" />
                  <div>
                    <h2 className="text-2xl font-display font-bold text-primary-dark dark:text-primary-light">Lingkungan & Suasana Belajar</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Nyaman, tenang, dan kondusif untuk belajar dan menghafal.</p>
                  </div>
                </div>
                <div className={cn("bg-primary-light/30 text-primary-dark p-2 rounded-full transition-transform duration-300", activeSection === 'lingkungan' ? "rotate-180" : "")}>
                  <ChevronDown size={20} />
                </div>
              </button>

              <AnimatePresence>
                {activeSection === 'lingkungan' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 grid md:grid-cols-2 gap-8 mt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 mt-6">
                        <div className="flex items-center mb-4">
                          <div className="bg-primary-dark/10 p-3 rounded-lg mr-4"><BookOpen className="text-primary-dark dark:text-primary-light h-6 w-6" /></div>
                          <div>
                            <h3 className="font-bold text-xl text-slate-900 dark:text-white">Suasana Belajar SD Tahfidz</h3>
                            <p className="text-xs text-primary-dark dark:text-primary-light font-bold uppercase tracking-wider">FULLDAY SCHOOL</p>
                          </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">Suasana belajar dibuat menyenangkan dan aktif. Jumlah siswa per kelas dibatasi agar guru dapat mendampingi lebih fokus, dan metode belajar dibuat variatif, menggabungkan penjelasan, praktik, permainan edukatif, dan pembiasaan adab sehari-hari.</p>
                        <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-400 text-sm">
                          <li>Kelas kecil dengan pendampingan intensif.</li>
                          <li>Pembiasaan adab di dalam dan luar kelas.</li>
                          <li>Anak didorong untuk mencintai Al-Qur'an, guru, teman, dan lingkungan sekitar.</li>
                        </ul>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 mt-6 md:mt-6">
                        <div className="flex items-center mb-4">
                          <div className="bg-primary-light/20 p-3 rounded-lg mr-4"><School className="text-primary-dark dark:text-primary-light h-6 w-6" /></div>
                          <div>
                            <h3 className="font-bold text-xl text-slate-900 dark:text-white">Suasana Pondok Putri (SMP/SMA)</h3>
                            <p className="text-xs text-primary-dark dark:text-primary-light font-bold uppercase tracking-wider">BOARDING SCHOOL</p>
                          </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">Santri tinggal di lingkungan yang terjaga dan terpantau, dengan jadwal harian yang jelas. Nilai kedisiplinan, kemandirian, dan tanggung jawab terus ditekankan melalui aktivitas harian, sementara guru dan ustadzah menjadi pembimbing sekaligus tempat bertanya.</p>
                        <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-400 text-sm">
                          <li>Jadwal kegiatan harian yang terarah dan seimbang.</li>
                          <li>Lingkungan asrama yang terjaga serta penuh bimbingan.</li>
                          <li>Guru dan ustadzah pembina hadir sebagai teladan dan tempat curhat yang aman.</li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Fasilitas (Collapsible) */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 overflow-hidden">
              <button
                onClick={() => toggleSection('fasilitas')}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center">
                  <LayoutGrid className="text-primary-dark dark:text-primary-light h-8 w-8 mr-4" />
                  <div>
                    <h2 className="text-2xl font-display font-bold text-primary-dark dark:text-primary-light">Fasilitas Penunjang Pendidikan</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Mendukung proses pendidikan yang optimal di sekolah dan pondok.</p>
                  </div>
                </div>
                <div className={cn("bg-primary-light/30 text-primary-dark p-2 rounded-full transition-transform duration-300", activeSection === 'fasilitas' ? "rotate-180" : "")}>
                  <ChevronDown size={20} />
                </div>
              </button>

              <AnimatePresence>
                {activeSection === 'fasilitas' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 mt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="grid md:grid-cols-3 gap-8 mt-6">
                        <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                          <h3 className="font-bold text-xl mb-3 text-slate-900 dark:text-white">Ruang Belajar & Tahfidz</h3>
                          <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-400 text-sm">
                            <li>Ruang kelas yang nyaman dan tertata rapi.</li>
                            <li>Ruang khusus tahfidz/halaqoh untuk setoran dan muroja'ah.</li>
                            <li>Perpustakaan dengan koleksi buku umum dan keislaman.</li>
                          </ul>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                          <h3 className="font-bold text-xl mb-3 text-slate-900 dark:text-white">Masjid & Asrama</h3>
                          <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-400 text-sm">
                            <li>Masjid/mushalla sebagai pusat ibadah harian dan halaqoh.</li>
                            <li>Asrama putri yang terjaga dengan pembagian kamar yang ideal.</li>
                            <li>Area wudhu dan kamar mandi yang terjaga kebersihannya.</li>
                          </ul>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                          <h3 className="font-bold text-xl mb-3 text-slate-900 dark:text-white">Area Penunjang Lain</h3>
                          <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-400 text-sm">
                            <li>Area bermain dan ruang terbuka aman untuk siswa SD.</li>
                            <li>Jika tersedia, ruang komputer/laboratorium untuk keterampilan tambahan.</li>
                            <li>Kerja sama dengan klinik atau tenaga medis terdekat untuk kondisi darurat.</li>
                          </ul>
                        </div>
                      </div>
                      <div className="mt-8 bg-primary-dark dark:bg-primary-dark/90 text-white p-8 rounded-xl flex items-center gap-6">
                        <ShieldCheck className="text-primary-light h-12 w-12 flex-shrink-0" />
                        <div>
                          <h3 className="text-xl font-bold mb-2">Keamanan & Kenyamanan Santri</h3>
                          <p className="text-slate-300 text-sm leading-relaxed">Keluar-masuk santri diatur dengan prosedur yang jelas, pengasuh atau ustadzah pembina selalu berada di area pondok untuk memantau kondisi santri, dan koordinasi dengan pihak medis dilakukakan untuk penanganan kesehatan.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pembinaan Karakter (Collapsible) */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 overflow-hidden">
              <button
                onClick={() => toggleSection('pembinaan')}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center">
                  <BadgeCheck className="text-primary-dark dark:text-primary-light h-8 w-8 mr-4" />
                  <div>
                    <h2 className="text-2xl font-display font-bold text-primary-dark dark:text-primary-light">Pembinaan Karakter & Adab</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Menanamkan akhlak, adab, dan kebiasaan baik.</p>
                  </div>
                </div>
                <div className={cn("bg-primary-light/30 text-primary-dark p-2 rounded-full transition-transform duration-300", activeSection === 'pembinaan' ? "rotate-180" : "")}>
                  <ChevronDown size={20} />
                </div>
              </button>

              <AnimatePresence>
                {activeSection === 'pembinaan' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 mt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="grid md:grid-cols-2 gap-8 mt-6">
                        <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                          <h3 className="font-bold text-xl mb-4 text-slate-900 dark:text-white">Jenjang SD Tahfidz</h3>
                          <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">Pembinaan karakter pada usia dasar dilakukan dengan pendekatan lembut namun konsisten, melalui pembiasaan dan teladan sehari-hari.</p>
                          <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-400 text-sm">
                            <li>Pembiasaan doa harian sebelum dan sesudah kegiatan.</li>
                            <li>Penanaman adab terhadap guru, teman, orang tua, dan lingkungan.</li>
                            <li>Pembiasaan shalat berjamaah dan cinta masjid sejak dini.</li>
                            <li>Penguatan sikap jujur, disiplin, dan tanggung jawab melalui aturan sederhana yang konsisten.</li>
                          </ul>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                          <h3 className="font-bold text-xl mb-4 text-slate-900 dark:text-white">Jenjang SMP & SMA Pondok Putri</h3>
                          <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">Pada masa remaja putri, fokus pembinaan karakter diperdalam melalui pembiasaan, penguatan adab, dan kegiatan keislaman yang terarah.</p>
                          <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-400 text-sm">
                            <li>Pembinaan adab muslimah dalam berpakaian, berbicara, dan berinteraksi.</li>
                            <li>Kegiatan halaqoh tarbiyah, muhadharah (latihan pidato), dan mentoring keislaman.</li>
                            <li>Penekanan kemandirian: merapikan kamar, mengatur jadwal belajar, mengelola waktu pribadi.</li>
                            <li>Teladan langsung dari guru dan ustadzah pembina dalam keseharian pondok.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Kolaborasi */}
          <section id="kolaborasi" className="pt-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4 text-primary-dark dark:text-primary-light">Kolaborasi dengan Orang Tua</h2>
            <p className="text-center text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-12">
              Khoiru Ummah meyakini bahwa pendidikan terbaik lahir dari kerja sama yang erat antara sekolah, pondok, dan keluarga. Karena itu, orang tua dilibatkan dalam berbagai bentuk kolaborasi yang positif dan terarah.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="md:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800">
                <h3 className="font-bold text-xl mb-4 font-display text-slate-900 dark:text-white">Bentuk Kolaborasi</h3>
                <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-400">
                  <li>Pertemuan wali murid berkala untuk menyamakan visi dan menyampaikan perkembangan anak.</li>
                  <li>Grup komunikasi resmi (WhatsApp/Telegram) untuk informasi penting dan pengumuman.</li>
                  <li>Program kajian atau seminar parenting Islami.</li>
                  <li>Kesempatan konsultasi dengan guru atau pembina terkait akademik, hafalan, dan karakter.</li>
                </ul>
              </div>
              <div className="bg-primary-dark text-white p-8 rounded-2xl shadow-lg">
                <h3 className="font-bold text-xl mb-4 font-display text-primary-light">Tujuan Kolaborasi</h3>
                <ul className="space-y-2 list-disc list-inside text-slate-200">
                  <li>Menyatukan arah pendidikan anak di rumah dan di lembaga.</li>
                  <li>Membantu orang tua memahami pola asuh yang selaras dengan nilai-nilai Islam.</li>
                  <li>Menjaga komunikasi yang sehat dan terbuka antara lembaga dan keluarga.</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 text-center">
              <p className="text-lg text-slate-600 dark:text-slate-400 italic">
                "Dengan kolaborasi yang baik, orang tua tidak hanya menjadi penonton, tetapi bagian penting dari proses tumbuh-kembang anak sebagai generasi Qur'ani yang kuat akidah dan adabnya."
              </p>
            </div>
          </section>

          {/* Guru & Pembina */}
          <section id="guru" className="pt-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4 text-primary-dark dark:text-primary-light">Guru & Pembina</h2>
            <p className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12">
              Dididik langsung oleh asatidz/asatidzah berkompeten & berpengalaman.
            </p>
            <div className="relative">
              <div className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
                {teachers.map((teacher, idx) => (
                  <div key={idx} className="snap-center shrink-0 w-3/4 sm:w-1/2 md:w-1/3 lg:w-1/4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-800 h-full group hover:-translate-y-2 transition-transform duration-300">
                      <div className="h-64 overflow-hidden">
                        <img alt={teacher.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={teacher.image} />
                      </div>
                      <div className="p-6 text-center relative">
                        <div className="w-20 h-1 bg-primary-light mx-auto -mt-10 mb-4 rounded-full relative z-10"></div>
                        <h3 className="font-bold text-lg font-display text-slate-900 dark:text-white">{teacher.name}</h3>
                        <p className="text-primary-dark dark:text-primary-light text-sm font-medium mt-1">{teacher.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-6">
                <a href="#" className="text-primary-dark dark:text-primary-light inline-flex items-center group font-medium">
                  Geser untuk melihat
                  <ChevronDown className="ml-1 h-4 w-4 rotate-[-90deg] transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="pt-12 pb-24" id="faq">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4 text-primary-dark dark:text-primary-light">Pertanyaan Umum (FAQ)</h2>
            <p className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
              Informasi yang sering ditanyakan oleh calon wali santri.
            </p>

            <div className="flex justify-center mb-8">
              <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-full inline-flex border border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => setActiveFaqTab('sd')}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-bold transition-all",
                    activeFaqTab === 'sd' ? "bg-primary-dark text-white shadow-md" : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                  )}
                >
                  SD Tahfidz
                </button>
                <button
                  onClick={() => setActiveFaqTab('pondok')}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-bold transition-all",
                    activeFaqTab === 'pondok' ? "bg-primary-dark text-white shadow-md" : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                  )}
                >
                  Pondok Putri
                </button>
              </div>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFaqTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {(activeFaqTab === 'sd' ? faqs.sd : faqs.pondok).map((item, idx) => (
                    <details key={idx} className="group bg-white dark:bg-slate-900 p-4 rounded-xl shadow-md border border-slate-100 dark:border-slate-800">
                      <summary className="flex justify-between items-center cursor-pointer list-none">
                        <span className="font-medium text-slate-900 dark:text-white group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors">
                          {item.q}
                        </span>
                        <div className="bg-primary-light/30 text-primary-dark p-2 rounded-full transition-transform transform group-open:rotate-180">
                          <ChevronDown size={16} />
                        </div>
                      </summary>
                      <div className="pt-3">
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </details>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="text-center mt-8 text-slate-600 dark:text-slate-400">
              Masih ada pertanyaan lain?
              <a className="text-primary-dark dark:text-primary-light font-bold inline-flex items-center ml-1 hover:underline" href="#">
                <PhoneCall className="h-4 w-4 mr-1" /> Hubungi Kami
              </a>
            </p>
          </section>

        </div>
      </main>
    </div>
  );
};

export default Overview;