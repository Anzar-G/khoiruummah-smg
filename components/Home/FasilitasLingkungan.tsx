import React from 'react';

interface FasilitasLingkunganProps {
  onViewFacilities?: () => void;
}

const FasilitasLingkungan: React.FC<FasilitasLingkunganProps> = ({ onViewFacilities }) => {
  return (
    <section className="py-16 md:py-24 bg-background-light dark:bg-background-dark" id="fasilitas">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary-dark dark:text-primary-light font-semibold font-body">Fasilitas</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-display font-bold text-zinc-900 dark:text-white">Lingkungan Belajar Modern & Lengkap</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 font-body">
            Kami menyediakan lingkungan belajar yang nyaman, aman, dan mendukung perkembangan santri secara holistik.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[160px] md:auto-rows-[250px]">
          {/* Library */}
          <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden shadow-lg group relative">
            <img
              alt="Interior of a library with bookshelves"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="absolute bottom-3 left-3 text-white font-semibold text-sm md:text-base drop-shadow-md">Perpustakaan</div>
          </div>

          {/* Classroom */}
          <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden shadow-lg group relative">
            <img
              alt="Classroom with desks and chairs"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="absolute bottom-3 left-3 text-white font-semibold text-sm md:text-base drop-shadow-md">Ruang Kelas</div>
          </div>

          {/* Mosque (Large) */}
          <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden shadow-lg group relative">
            <img
              alt="Exterior view of the school mosque"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=2000&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="absolute bottom-4 left-4 text-white font-bold text-lg md:text-2xl drop-shadow-md">Masjid Jami'</div>
          </div>

          {/* Lab */}
          <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden shadow-lg group relative">
            <img
              alt="Students in a science laboratory"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="absolute bottom-3 left-3 text-white font-semibold text-sm md:text-base drop-shadow-md">Laboratorium</div>
          </div>

          {/* Dorm */}
          <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden shadow-lg group relative">
            <img
              alt="Dormitory room"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="absolute bottom-3 left-3 text-white font-semibold text-sm md:text-base drop-shadow-md">Asrama Putri</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FasilitasLingkungan;
