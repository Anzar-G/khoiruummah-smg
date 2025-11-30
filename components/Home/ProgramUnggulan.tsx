import React from 'react';
import { BookOpen, School, Castle } from 'lucide-react';

interface ProgramUnggulanProps {
  onViewPrograms?: () => void;
}

const ProgramUnggulan: React.FC<ProgramUnggulanProps> = ({ onViewPrograms }) => {
  return (
    <section className="py-16 md:py-24 bg-zinc-50 dark:bg-zinc-900/50" id="program">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-primary-dark dark:text-primary-light font-semibold font-body">Program Unggulan</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-display font-bold text-zinc-900 dark:text-white">Kurikulum Holistik untuk Generasi Terbaik</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 font-body">
            Kurikulum kami dirancang untuk mencetak generasi terbaik di bidang Tahfidz, akademik, dan karakter islami yang kuat.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* SD Tahfidz */}
          <div className="bg-white dark:bg-zinc-800/80 p-8 rounded-2xl shadow-lg border border-transparent dark:border-zinc-700/50 hover:border-primary-light/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="bg-primary-light h-14 w-14 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <BookOpen className="text-primary-dark w-8 h-8" />
            </div>
            <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-white">SD Tahfidz</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-300 font-body leading-relaxed">
              Program pendidikan dasar dengan fokus hafalan Al-Qur'an 3 Juz (28, 29, 30) dan dasar-dasar akademik yang kuat.
            </p>
          </div>

          {/* SMP Boarding */}
          <div className="bg-white dark:bg-zinc-800/80 p-8 rounded-2xl shadow-lg border border-transparent dark:border-zinc-700/50 hover:border-primary-light/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="bg-primary-light h-14 w-14 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <School className="text-primary-dark w-8 h-8" />
            </div>
            <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-white">SMP Boarding School</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-300 font-body leading-relaxed">
              Pendidikan menengah pertama berasrama dengan target hafalan 15 Juz, pendalaman ilmu syar'i, dan akademik.
            </p>
          </div>

          {/* SMA Pondok */}
          <div className="bg-white dark:bg-zinc-800/80 p-8 rounded-2xl shadow-lg border border-transparent dark:border-zinc-700/50 hover:border-primary-light/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="bg-primary-light h-14 w-14 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Castle className="text-primary-dark w-8 h-8" />
            </div>
            <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-white">SMA Pondok Putri</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-300 font-body leading-relaxed">
              Program khusus putri dengan lingkungan yang kondusif untuk menghafal 30 Juz dan persiapan ke perguruan tinggi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramUnggulan;
