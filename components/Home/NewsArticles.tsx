import React from 'react';

interface NewsArticlesProps {
  onViewAllNews?: () => void;
}

const NewsArticles: React.FC<NewsArticlesProps> = ({ onViewAllNews }) => {
  return (
    <section className="py-16 md:py-24 bg-zinc-50 dark:bg-zinc-900/50" id="berita">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-zinc-900 dark:text-white">Kabar Terbaru</h2>
            <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400 font-body">
              Ikuti kegiatan dan prestasi terbaru dari keluarga besar Khoiru Ummah.
            </p>
          </div>
          <button
            onClick={onViewAllNews}
            className="mt-4 md:mt-0 inline-block px-5 py-2.5 text-sm font-semibold text-primary-dark dark:text-primary-light border border-primary-dark/20 dark:border-primary-light/20 rounded-lg hover:bg-primary-dark/5 dark:hover:bg-primary-light/10 transition-colors"
          >
            Lihat Semua Berita
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Featured News */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                alt="Students celebrating a victory in a competition"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&q=80"
              />
            </div>
            <div className="mt-6">
              <span className="text-sm text-primary-dark dark:text-primary-light font-semibold uppercase tracking-wider">Prestasi</span>
              <h3 className="mt-2 text-2xl font-display font-bold text-zinc-900 dark:text-white group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors">
                Khoiru Ummah Juara Lomba Tahfidz Tingkat Kota
              </h3>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400 font-body leading-relaxed">
                Tim Tahfidz Khoiru Ummah berhasil meraih juara pertama dalam Musabaqah Hifzhil Qur'an (MHQ) tingkat kota, membuktikan kualitas program Tahfidz yang unggul.
              </p>
              <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">12 Oktober 2024</p>
            </div>
          </div>

          {/* News List */}
          <div className="space-y-8">
            {/* Item 1 */}
            <div className="group flex items-start gap-6 cursor-pointer">
              <div className="w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden shadow-md">
                <img
                  alt="A group of students on a field trip"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=400&q=80"
                />
              </div>
              <div>
                <span className="text-sm text-primary-dark dark:text-primary-light font-semibold uppercase tracking-wider">Kegiatan</span>
                <h4 className="mt-1 font-display font-semibold text-zinc-900 dark:text-white group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors">
                  Studi Lapangan ke Museum Sains dan Teknologi
                </h4>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">28 September 2024</p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="group flex items-start gap-6 cursor-pointer">
              <div className="w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden shadow-md">
                <img
                  alt="A seminar with parents and teachers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=400&q=80"
                />
              </div>
              <div>
                <span className="text-sm text-primary-dark dark:text-primary-light font-semibold uppercase tracking-wider">Info</span>
                <h4 className="mt-1 font-display font-semibold text-zinc-900 dark:text-white group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors">
                  Seminar Parenting: Mendidik Anak di Era Digital
                </h4>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">15 September 2024</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="group flex items-start gap-6 cursor-pointer">
              <div className="w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden shadow-md">
                <img
                  alt="Students participating in a community service event"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://images.unsplash.com/photo-1515165562835-c4c9e0737eaa?auto=format&fit=crop&w=400&q=80"
                />
              </div>
              <div>
                <span className="text-sm text-primary-dark dark:text-primary-light font-semibold uppercase tracking-wider">Komunitas</span>
                <h4 className="mt-1 font-display font-semibold text-zinc-900 dark:text-white group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors">
                  Bakti Sosial dan Pembagian Sembako
                </h4>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">05 September 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsArticles;