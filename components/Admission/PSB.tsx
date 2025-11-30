import React, { useState } from 'react';
import {
  Calendar,
  ArrowRight,
  Eye,
  BookOpen,
  CheckCircle,
  Home,
  Users,
  Clock,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

const PSB: React.FC = () => {
  return (
    <div className="w-full bg-background-light dark:bg-background-dark font-body text-slate-800 dark:text-slate-200">

      {/* Hero Section */}
      <header className="relative bg-primary-dark text-white py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuAmsBlRu1hbaNABzaxgYK6yF8KRgLtRI0u1mEzha61ct0lD9i5O2gUmVkVIEq1vmrMOcKBnOBVGg2wIYCp6m4I5B_6PpY36WG6Bk-0cZ7VJJ5ka0-MwZfcMwuwK--bMaW7LoeB4drsFygZTtt4upz-4T8CO2eAgZvhlxc2zaXCh3I9pFZC90oE5XfX_Mrgwi-HOqv1d1TbXWzbNXztrmTiHvD5PMDQWW1-Vf8vQadFcD-gl4u-yh76jsYItlH24g5rBSR7QXk-s4Qd5')] bg-cover bg-center opacity-20"></div>
        <div className="container mx-auto relative z-10">
          <div className="inline-flex items-center bg-primary-light text-primary-dark px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Calendar className="mr-2 h-4 w-4" />
            PENDAFTARAN TAHUN AJARAN 2025/2026
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-4 leading-tight">
            Penerimaan Santri Baru
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-slate-300 mb-8 font-light">
            Bergabunglah bersama keluarga besar Khoiru Ummah. Mari siapkan generasi Qur'ani yang cerdas, berakhlak mulia, dan siap menjadi pemimpin masa depan.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="#jenjang" className="bg-primary-light text-primary-dark font-bold py-3 px-8 rounded-xl shadow-lg hover:brightness-110 transition-all flex items-center">
              Daftar Sekarang
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a href="#alur" className="bg-white/10 text-white font-medium py-3 px-8 rounded-xl hover:bg-white/20 transition-colors flex items-center backdrop-blur-sm">
              <Eye className="mr-2 h-5 w-5" />
              Lihat Alur Pendaftaran
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-20 bg-background-light dark:bg-background-dark" style={{ clipPath: 'ellipse(80% 100% at 50% 100%)' }}></div>
      </header>

      {/* Pilih Jenjang */}
      <section className="py-24 bg-background-light dark:bg-background-dark" id="jenjang">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-display font-bold text-center mb-4 text-primary-dark dark:text-primary-light">Pilih Jenjang Pendidikan</h2>
          <p className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16">
            Pilih jenjang pendidikan yang sesuai untuk putra/putri Anda. Setiap jenjang memiliki keunggulan dan fokus pendidikan yang berbeda.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* SD Tahfidz */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center flex flex-col shadow-sm hover:shadow-xl transition-shadow duration-300 group">
              <div className="mx-auto w-20 h-20 mb-6 flex items-center justify-center bg-primary-dark/10 dark:bg-primary-light/10 rounded-2xl group-hover:scale-110 transition-transform">
                <BookOpen className="text-primary-dark dark:text-primary-light h-10 w-10" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2 text-slate-900 dark:text-white">SD Tahfidz</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm font-medium">Fullday School (Putra & Putri)</p>
              <p className="text-slate-600 dark:text-slate-300 flex-grow mb-6 text-left text-sm leading-relaxed">
                Program pendidikan dasar dengan penekanan pada tahfidz Al-Qur'an dan pengembangan karakter Islami.
              </p>
              <ul className="space-y-3 text-left mb-8 flex-grow text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Usia 6–12 tahun</li>
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Fullday school (07.30 - 15.30 WIB)</li>
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Target hafalan 3–5 Juz</li>
              </ul>
              <a href="#" className="mt-auto bg-primary-dark text-white font-semibold py-3 px-6 rounded-xl hover:bg-primary-800 transition-colors w-full">Daftar SD Tahfidz</a>
            </div>

            {/* SMP Pondok Putri */}
            <div className="bg-white dark:bg-slate-900 border-2 border-primary-light rounded-2xl p-8 text-center flex flex-col shadow-lg hover:shadow-2xl transition-shadow duration-300 relative group transform md:-translate-y-4">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-light text-primary-dark px-4 py-1 rounded-full text-xs font-bold tracking-wider">PALING DIMINATI</div>
              <div className="mx-auto w-20 h-20 mb-6 flex items-center justify-center bg-primary-light/20 rounded-2xl group-hover:scale-110 transition-transform">
                <Home className="text-primary-dark dark:text-primary-light h-10 w-10" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2 text-slate-900 dark:text-white">SMP Pondok Putri</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm font-medium">Boarding School (Khusus Putri)</p>
              <p className="text-slate-600 dark:text-slate-300 flex-grow mb-6 text-left text-sm leading-relaxed">
                Pendidikan menengah pertama berbasis asrama dengan fokus tahfidz Al-Qur'an dan pengembangan kepribadian Islami.
              </p>
              <ul className="space-y-3 text-left mb-8 flex-grow text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Lulusan SD/MI sederajat</li>
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Boarding school full day</li>
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Target hafalan 15 Juz</li>
              </ul>
              <a href="#" className="mt-auto bg-primary-light text-primary-dark font-bold py-3 px-6 rounded-xl hover:brightness-105 transition-colors w-full">Daftar SMP Pondok Putri</a>
            </div>

            {/* SMA Pondok Putri */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center flex flex-col shadow-sm hover:shadow-xl transition-shadow duration-300 group">
              <div className="mx-auto w-20 h-20 mb-6 flex items-center justify-center bg-primary-dark/10 dark:bg-primary-light/10 rounded-2xl group-hover:scale-110 transition-transform">
                <Users className="text-primary-dark dark:text-primary-light h-10 w-10" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2 text-slate-900 dark:text-white">SMA Pondok Putri</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm font-medium">Boarding School (Khusus Putri)</p>
              <p className="text-slate-600 dark:text-slate-300 flex-grow mb-6 text-left text-sm leading-relaxed">
                Pendidikan menengah atas berbasis asrama dengan penguatan tahfidz Al-Qur'an dan persiapan perguruan tinggi.
              </p>
              <ul className="space-y-3 text-left mb-8 flex-grow text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Lulusan SMP/MTS sederajat</li>
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Boarding school full day</li>
                <li className="flex items-center"><CheckCircle className="text-primary-light mr-3 h-5 w-5 flex-shrink-0" />Target hafalan 30 Juz</li>
              </ul>
              <a href="#" className="mt-auto bg-primary-dark text-white font-semibold py-3 px-6 rounded-xl hover:bg-primary-800 transition-colors w-full">Daftar SMA Pondok Putri</a>
            </div>

          </div>
        </div>
      </section>

      {/* Alur Pendaftaran */}
      <section className="py-24 bg-slate-50 dark:bg-slate-800/50" id="alur">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-display font-bold text-center mb-4 text-primary-dark dark:text-primary-light">Alur Pendaftaran</h2>
          <p className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16">
            Ikuti langkah-langkah pendaftaran berikut untuk bergabung dengan keluarga besar Khoiru Ummah.
          </p>

          <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-2xl shadow-lg max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-slate-100 dark:border-slate-800 pb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center mb-2">
                  <Calendar className="text-primary-dark dark:text-primary-light mr-3 h-6 w-6" />
                  Jadwal PSB 2025/2026
                </h3>
                <p className="text-slate-500 dark:text-slate-400">Gelombang 1 sedang berlangsung. Segera daftar sebelum kuota penuh!</p>
              </div>
              <div className="flex items-start space-x-6 mt-6 md:mt-0">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-dark dark:text-primary-light font-display">29</div>
                  <div className="text-xs font-bold text-slate-400 tracking-wider mt-1">HARI</div>
                </div>
                <div className="text-4xl font-bold text-slate-300">:</div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-dark dark:text-primary-light font-display">23</div>
                  <div className="text-xs font-bold text-slate-400 tracking-wider mt-1">JAM</div>
                </div>
                <div className="text-4xl font-bold text-slate-300">:</div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-dark dark:text-primary-light font-display">59</div>
                  <div className="text-xs font-bold text-slate-400 tracking-wider mt-1">MENIT</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-0 h-full w-0.5 bg-slate-200 dark:bg-slate-700"></div>
              <div className="space-y-12">
                {[
                  { step: 1, title: "Pendaftaran Online", date: "1 Nov – 31 Des 2024", desc: "Isi formulir & upload berkas via website." },
                  { step: 2, title: "Tes Seleksi", date: "Januari 2025", desc: "Tes akademik & wawancara orang tua." },
                  { step: 3, title: "Pengumuman", date: "Februari 2025", desc: "Hasil seleksi diumumkan via WA/Email." },
                  { step: 4, title: "Daftar Ulang", date: "Maret 2025", desc: "Pembayaran & pengukuran seragam." },
                ].map((item, idx) => (
                  <div key={idx} className="relative pl-12 group">
                    <div className="absolute left-0 top-1.5 flex items-center justify-center w-9 h-9 bg-primary-dark text-white rounded-full z-10 border-4 border-white dark:border-slate-900 group-hover:scale-110 transition-transform">
                      <span className="font-bold text-sm">{item.step}</span>
                    </div>
                    <div className={cn(
                      "p-6 rounded-xl transition-all duration-300 border",
                      idx === 0
                        ? "bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800"
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-primary-200"
                    )}>
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 gap-2">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h4>
                        <span className={cn(
                          "text-xs font-bold px-3 py-1 rounded-full",
                          idx === 0
                            ? "bg-primary-dark text-white"
                            : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                        )}>{item.date}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-12">
              <a href="#" className="inline-flex items-center bg-primary-light text-primary-dark font-bold py-3 px-8 rounded-xl shadow-lg hover:brightness-105 transition-all">
                Daftar Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background-light dark:bg-background-dark" id="faq">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-display font-bold text-center mb-4 text-primary-dark dark:text-primary-light">Pertanyaan Umum</h2>
          <p className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16">
            Temukan jawaban atas pertanyaan yang sering diajukan seputar Penerimaan Santri Baru.
          </p>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "Apa saja persyaratan untuk mendaftar SD Tahfidz?",
                a: (
                  <>
                    <p className="mb-2">Persyaratan pendaftaran SD Tahfidz meliputi:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Usia minimal 6 tahun per 1 Juli 2025</li>
                      <li>Fotokopi akta kelahiran dan KK</li>
                      <li>Pas foto 3x4 (2 lembar)</li>
                      <li>Mengikuti tes kematangan sekolah</li>
                    </ul>
                  </>
                )
              },
              {
                q: "Apakah ada tes masuk untuk jenjang SMP/SMA?",
                a: (
                  <>
                    <p className="mb-2">Ya, untuk jenjang SMP dan SMA Pondok Putri ada beberapa tahap tes yang harus diikuti:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Tes baca Al-Qur'an</li>
                      <li>Tes akademik (Matematika, IPA, IPS, Bahasa Inggris)</li>
                      <li>Wawancara calon santri dan orang tua</li>
                      <li>Observasi psikologis</li>
                    </ul>
                  </>
                )
              },
              {
                q: "Berapa biaya pendaftaran dan uang masuknya?",
                a: (
                  <>
                    <p className="mb-2">Biaya pendaftaran sebesar Rp 250.000 untuk semua jenjang. Untuk biaya masuk dan SPP bervariasi tergantung jenjang:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li><strong>SD Tahfidz:</strong> Rp 5.000.000 (uang pangkal) + Rp 750.000/bulan</li>
                      <li><strong>SMP Pondok Putri:</strong> Rp 7.500.000 (uang pangkal) + Rp 1.200.000/bulan (include asrama)</li>
                      <li><strong>SMA Pondok Putri:</strong> Rp 8.500.000 (uang pangkal) + Rp 1.500.000/bulan (include asrama)</li>
                    </ul>
                    <p className="mt-2 text-sm italic">*Tersedia beasiswa untuk calon santri berprestasi dan yatim piatu.</p>
                  </>
                )
              }
            ].map((item, idx) => (
              <details key={idx} className="group bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer shadow-sm">
                <summary className="flex justify-between items-center font-semibold text-lg text-slate-900 dark:text-white list-none">
                  {item.q}
                  <ChevronDown className="transition-transform duration-300 group-open:rotate-180 text-slate-400" />
                </summary>
                <div className="mt-4 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-500 dark:text-slate-400 mb-4">Masih ada pertanyaan lain?</p>
            <a href="#" className="text-primary-dark dark:text-primary-light font-bold inline-flex items-center hover:underline">
              <MessageCircle className="mr-2 h-5 w-5" />
              Hubungi Kami
            </a>
          </div>
        </div>
      </section>

      {/* Footer Mini (Kontak Admin PSB) */}
      <footer className="bg-primary-dark text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold mb-8">Kontak Admin PSB</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12 text-lg mb-12">
            <a href="tel:+6281234567890" className="flex items-center hover:text-primary-light transition-colors">
              <Phone className="mr-3 h-6 w-6 text-primary-light" />
              +62 812–3456–7890 (Ibu Siti)
            </a>
            <a href="mailto:psb@khoiruummah.sch.id" className="flex items-center hover:text-primary-light transition-colors">
              <Mail className="mr-3 h-6 w-6 text-primary-light" />
              psb@khoiruummah.sch.id
            </a>
          </div>
          <div className="border-t border-white/10 pt-8 text-slate-400 text-sm">
            © 2025 Khoiru Ummah Islamic School. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
};

export default PSB;