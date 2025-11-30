import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  CheckCircle,
  Calendar,
  GraduationCap,
  Brain,
  Globe,
  School,
  Beaker,
  Star,
  MapPin,
  Phone,
  Mail,
  Menu,
  Image as ImageIcon,
  MessageCircle,
  LayoutGrid,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

const Curriculum: React.FC = () => {
  const [activeCurriculum, setActiveCurriculum] = useState<'sd' | 'smp' | 'sma' | null>('sd');

  const toggleCurriculum = (id: 'sd' | 'smp' | 'sma') => {
    setActiveCurriculum(prev => (prev === id ? null : id));
  };

  return (
    <div className="w-full bg-background-light dark:bg-background-dark font-body text-slate-800 dark:text-slate-200">

      {/* Hero Section */}
      <header className="relative bg-primary-dark text-white py-32 px-4 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
        <img
          alt="An open book on a wooden table, symbolizing learning"
          className="absolute inset-0 w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2000&auto=format&fit=crop"
        />
        <div className="relative z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">Kurikulum Terpadu</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-200 font-light">
            Memadukan Kurikulum Nasional (Merdeka) dengan Kurikulum Khas Pesantren (Tahfidz & Diniyah) untuk mencetak generasi ulul albab.
          </p>
        </div>
      </header>

      <div className="py-16 md:py-24 px-4 md:px-12 container mx-auto">

        {/* Section 1: SD Tahfidz & Jadwal */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

            {/* SD Sidebar Info */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md border-l-4 border-primary-light">
              <div className="flex items-center mb-4">
                <BookOpen className="text-primary-dark text-3xl mr-3" />
                <h3 className="text-2xl font-display font-bold text-primary-dark dark:text-primary-light">SD Tahfidz</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Program pendidikan dasar yang mengutamakan penanaman adab, bacaan Al-Qur'an yang fasih (tahsin), dan dasar-dasar akademik yang kuat.
              </p>
              <div className="space-y-4">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex items-center">
                  <Clock className="text-primary-600 mr-3 h-5 w-5" />
                  <span className="text-sm font-medium">07.00 – 15.30 WIB (Fullday)</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex items-center">
                  <CheckCircle className="text-primary-600 mr-3 h-5 w-5" />
                  <span className="text-sm font-medium">Target Hafalan: 3 Juz (30, 29, 28)</span>
                </div>
              </div>
            </div>

            {/* Jadwal Harian */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-display font-bold text-slate-800 dark:text-slate-100 mb-8 text-center lg:text-left">Jadwal Harian Siswa</h2>
              <div className="relative pl-4 md:pl-12">
                <div className="absolute left-2 md:left-6 top-2 bottom-2 w-0.5 bg-slate-300 dark:bg-slate-700"></div>
                <div className="space-y-8">
                  {[
                    { time: '07.00 – 07.30', title: 'Sholat Dhuha & Murojaah Pagi' },
                    { time: '07.30 – 09.30', title: 'Tahfidz & Tahsin Al-Qur\'an' },
                    { time: '09.30 – 10.00', title: 'Istirahat & Snack Pagi' },
                    { time: '10.00 – 12.00', title: 'Pembelajaran Akademik (Tematik/Mapel)' },
                    { time: '12.00 – 13.00', title: 'Sholat Dzuhur Berjamaah & Makan Siang' },
                    { time: '13.00 – 15.00', title: 'Lanjutan Pembelajaran Akademik' },
                    { time: '15.00 – 15.30', title: 'Sholat Ashar & Persiapan Pulang' },
                  ].map((item, idx) => (
                    <div key={idx} className="relative flex items-center group">
                      <div className="absolute left-0 -translate-x-1/2 md:-translate-x-1/2 bg-primary-light text-primary-dark w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center z-10 shadow-sm group-hover:scale-110 transition-transform">
                        <Clock className="w-4 h-4 md:w-6 md:h-6" />
                      </div>
                      <div className="ml-6 md:ml-8 bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm flex-1 border border-slate-100 dark:border-slate-800 hover:border-primary-light/50 transition-colors">
                        <p className="font-semibold text-slate-800 dark:text-slate-100">{item.title}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-mono">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Rutinitas Pondok */}
        <section className="mb-24">
          <h2 className="text-3xl font-display font-bold text-slate-800 dark:text-slate-100 mb-12 text-center">Rutinitas Harian Santriwati</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

            {/* Column 1 */}
            <div className="lg:col-span-1 space-y-4">
              {[
                { time: '03.30 – 05.00', title: 'Qiyamul Lail & Sholat Subuh' },
                { time: '06.30 – 07.15', title: 'Persiapan Sekolah & Sarapan' },
                { time: '12.00 – 13.00', title: 'Ishoma Siang' },
                { time: '15.30 – 17.00', title: 'Ekstrakurikuler / Mandiri' },
                { time: '19.30 – 20.30', title: 'Makan Malam & Sholat Isya' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border-l-4 border-amber-400">
                  <p className="text-sm text-amber-600 dark:text-amber-400 font-bold font-mono">{item.time}</p>
                  <p className="font-semibold text-lg text-slate-800 dark:text-slate-100">{item.title}</p>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="lg:col-span-1 space-y-4">
              {[
                { time: '05.00 – 06.30', title: 'Halaqah Tahfidz Pagi' },
                { time: '07.15 – 12.00', title: 'Sekolah Formal (KBM)' },
                { time: '13.00 – 15.00', title: 'Pelajaran Diniyah / Kepondokan' },
                { time: '18.00 – 19.30', title: 'Sholat Maghrib & Murojaah' },
                { time: '20.30 – 21.30', title: 'Belajar Mandiri (Muqobalah)' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border-l-4 border-amber-400">
                  <p className="text-sm text-amber-600 dark:text-amber-400 font-bold font-mono">{item.time}</p>
                  <p className="font-semibold text-lg text-slate-800 dark:text-slate-100">{item.title}</p>
                </div>
              ))}
            </div>

            {/* Column 3: Info Pondok */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md border-l-4 border-amber-400">
              <div className="flex items-center mb-4">
                <School className="text-amber-500 text-3xl mr-3" />
                <h3 className="text-2xl font-display font-bold text-amber-600 dark:text-amber-400">SMP/SMA Pondok</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Pendidikan berbasis asrama yang intensif, memadukan kurikulum dinas, kepesantrenan, dan pembinaan karakter muslimah sejati.
              </p>
              <div className="space-y-4">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex items-center">
                  <Calendar className="text-amber-500 mr-3 h-5 w-5" />
                  <span className="text-sm font-medium">24 Jam (Boarding School)</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex items-center">
                  <CheckCircle className="text-amber-500 mr-3 h-5 w-5" />
                  <span className="text-sm font-medium">Target Hafalan: 30 Juz (Takhassus)</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Section 3: Komposisi Kurikulum (Accordion) */}
        <section className="mb-24">
          <h2 className="text-3xl font-display font-bold text-slate-800 dark:text-slate-100 mb-12 text-center">Komposisi Kurikulum</h2>
          <div className="max-w-4xl mx-auto space-y-4">

            {/* SD Accordion */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 overflow-hidden">
              <button
                onClick={() => toggleCurriculum('sd')}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="bg-primary-light/20 p-3 rounded-xl mr-4">
                    <BookOpen className="text-primary-dark dark:text-primary-light h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Kurikulum SD</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Fondasi Iman & Ilmu</p>
                  </div>
                </div>
                <div className={cn("bg-primary-light/30 text-primary-dark p-2 rounded-full transition-transform duration-300", activeCurriculum === 'sd' ? "rotate-180" : "")}>
                  <ChevronDown size={20} />
                </div>
              </button>

              <AnimatePresence>
                {activeCurriculum === 'sd' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800">
                      <div className="grid md:grid-cols-2 gap-8 mt-6">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center text-sm uppercase tracking-wider text-primary-600 dark:text-primary-400"><Globe className="mr-2 h-4 w-4" /> Umum (Diknas)</h4>
                          <ul className="list-disc list-inside ml-1 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                            <li>Matematika, IPA, IPS</li>
                            <li>Bahasa Indonesia</li>
                            <li>PPKn</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center text-sm uppercase tracking-wider text-primary-600 dark:text-primary-400"><BookOpen className="mr-2 h-4 w-4" /> Diniyah</h4>
                          <ul className="list-disc list-inside ml-1 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                            <li>Tahfidz & Tahsin (Metode Umi)</li>
                            <li>Aqidah Akhlak</li>
                            <li>Fiqih Ibadah Dasar</li>
                            <li>Sirah Nabawiyah</li>
                            <li>Bahasa Arab Dasar</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SMP Accordion */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 overflow-hidden">
              <button
                onClick={() => toggleCurriculum('smp')}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-xl mr-4">
                    <School className="text-amber-600 dark:text-amber-400 h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Kurikulum SMP</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Pengembangan Diri</p>
                  </div>
                </div>
                <div className={cn("bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 p-2 rounded-full transition-transform duration-300", activeCurriculum === 'smp' ? "rotate-180" : "")}>
                  <ChevronDown size={20} />
                </div>
              </button>

              <AnimatePresence>
                {activeCurriculum === 'smp' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800">
                      <div className="grid md:grid-cols-2 gap-8 mt-6">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center text-sm uppercase tracking-wider text-amber-600 dark:text-amber-400"><Globe className="mr-2 h-4 w-4" /> Umum (K13/Merdeka)</h4>
                          <ul className="list-disc list-inside ml-1 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                            <li>Matematika, IPA Terpadu</li>
                            <li>Bahasa Inggris & Indonesia</li>
                            <li>IPS Terpadu</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center text-sm uppercase tracking-wider text-amber-600 dark:text-amber-400"><School className="mr-2 h-4 w-4" /> Kepondokan</h4>
                          <ul className="list-disc list-inside ml-1 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                            <li>Tahfidz Intensif</li>
                            <li>Bahasa Arab (Nahwu Shorof)</li>
                            <li>Hadits Arba'in</li>
                            <li>Fiqih Wanita</li>
                            <li>Mutholaah</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SMA Accordion */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 overflow-hidden">
              <button
                onClick={() => toggleCurriculum('sma')}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="bg-primary-dark/10 p-3 rounded-xl mr-4">
                    <GraduationCap className="text-primary-dark dark:text-primary-light h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Kurikulum SMA</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Persiapan Perguruan Tinggi</p>
                  </div>
                </div>
                <div className={cn("bg-primary-dark/10 text-primary-dark dark:text-primary-light p-2 rounded-full transition-transform duration-300", activeCurriculum === 'sma' ? "rotate-180" : "")}>
                  <ChevronDown size={20} />
                </div>
              </button>

              <AnimatePresence>
                {activeCurriculum === 'sma' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800">
                      <div className="grid md:grid-cols-2 gap-8 mt-6">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center text-sm uppercase tracking-wider text-primary-dark dark:text-primary-light"><Beaker className="mr-2 h-4 w-4" /> Peminatan</h4>
                          <ul className="list-disc list-inside ml-1 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                            <li>MIPA (Matematika, Fisika, Kimia, Biologi)</li>
                            <li>IPS (Ekonomi, Sosiologi, Geografi)</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center text-sm uppercase tracking-wider text-primary-dark dark:text-primary-light"><Star className="mr-2 h-4 w-4" /> Takhassus</h4>
                          <ul className="list-disc list-inside ml-1 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                            <li>Sanad Tahfidz</li>
                            <li>Ulumul Syar'i (Tafsir, Balaghah)</li>
                            <li>Persiapan Timur Tengah / PTN</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </section>

      </div>

      {/* Section 4: Suasana Belajar */}
      <section className="bg-primary-dark py-24 px-4 md:px-12">
        <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Suasana Belajar</h2>
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Halaqah Tahfidz", img: "https://images.unsplash.com/photo-1594247296568-7c8702c2dbb5?q=80&w=600&auto=format&fit=crop" },
            { title: "Kelas Interaktif", img: "https://images.unsplash.com/photo-1427504746696-ea5abd71a309?q=80&w=600&auto=format&fit=crop" },
            { title: "Laboratorium Sains", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop" },
            { title: "Mutholaah Malam", img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=600&auto=format&fit=crop" },
          ].map((item, idx) => (
            <div key={idx} className="relative rounded-2xl overflow-hidden group h-80 shadow-lg cursor-pointer">
              <img
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={item.img}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-6">
                <h3 className="text-white text-xl font-semibold font-display">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Curriculum;