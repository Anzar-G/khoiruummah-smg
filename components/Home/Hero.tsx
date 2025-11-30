import React from 'react';
import { PlayCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative hero-bg overflow-hidden py-24 md:py-32 min-h-[600px] flex items-center">
      <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white leading-tight animate-fadeInUp">
          Mencetak Generasi Qur'ani,<br />Berakhlak Mulia.
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-zinc-300 font-body animate-fadeInUp delay-100">
          Pendidikan Tahfidz terpadu berbasis Islam untuk membentuk pemimpin masa depan yang cerdas, berintegritas, dan hafal Al-Qur'an.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 animate-fadeInUp delay-200">
          <a
            href="#program"
            className="bg-primary-light w-full sm:w-auto px-6 py-3 text-base font-bold text-primary-dark rounded-lg shadow-lg hover:brightness-110 transition-all duration-300"
          >
            Jelajahi Program
          </a>
          <a
            href="#video-profil"
            className="bg-white/10 w-full sm:w-auto backdrop-blur-sm px-6 py-3 text-base font-semibold text-white rounded-lg shadow-lg hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
          >
            <PlayCircle className="w-6 h-6" />
            <span>Tonton Video Profil</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;