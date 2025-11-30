import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Calendar, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data based on User's HTML
const newsData = [
  {
    id: 1,
    title: 'Prestasi Tim Robotik di Kompetisi Nasional',
    summary: 'Tim robotik sekolah kita berhasil meraih juara pertama dalam ajang kompetisi robotik tingkat nasional.',
    date: '15 Oktober 2023',
    category: 'Prestasi',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQoWPuaX3gFgvJU0GJM_iaapKIget559dwpcrDUlxblzpku2sWOtki8BkfmrwYVbTbmfzDNBBKQRdpIuYGOv3B4t2803uEroRH7OD2q6-pzg92XFclW7-cWANp5K03dqCXW6ywbR8d_D8o4Pl6zH69_2QxSZsEPH3COtebbf2z5GUwK5Xt5wOu2Dy2dEwmP5vqn0M3lAtziOsgXAqppvh4kWPaqhQs-Alh6Jzb89XHeKwSoTgE93r239uC5iDWw1hLjjeSrin6P0jZ'
  },
  {
    id: 2,
    title: 'Festival Seni dan Budaya Sekolah Berlangsung Meriah',
    summary: 'Acara tahunan festival seni dan budaya telah sukses diselenggarakan dengan partisipasi aktif dari seluruh siswa.',
    date: '12 Oktober 2023',
    category: 'Acara Sekolah',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDraUjBbehYlwkvZIlCyxLrN2rI8lvVq6MLiRp21OFoeeDnnbALbHalx7BM2-UsEmmikRiiWyryoHlmYuMoKLx524HqXF_53rYvk4bxnVeanqpZ_reRYA4g7TrJIQarXFCMe-SbId6jvxecOBQzMN_XwtX0uP5isaiyCdxoxPqiuXC8A5NpKiURzrPnz9gRNQd9c47nQsFlplppae0txO5U7LanHjo6OlZ-6uV1piV76kklqZUGbw3kcTi0-N-4ED6JlguapM2VXvJt'
  },
  {
    id: 3,
    title: 'Siswa Raih Medali Emas di Olimpiade Sains',
    summary: 'Seorang siswa dari kelas 11 berhasil membawa pulang medali emas dalam olimpiade sains yang bergengsi.',
    date: '10 Oktober 2023',
    category: 'Prestasi',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBz7Wj1SWCo2rLfRNVmIH_uium4YcwfnISGAUVZnXrcJGAhuHnLQ24hPr-wfdlLwHwQO2kyuHimupgnpXxbnFSf2YYvGCdP0ZAC-IjOAEqE3U6_SCP9ePpnT30QzM3YeXzqRz56JL69PvW-XOCxFr4gWR0mTd8fbseysidqHWsylMxd9i1Xr2OmqubcLb_KFeCmNWDGwWpBXWO5Dh849caz6GU3ugOqfZiqcovciirSBy4MHpjQmn6odPlJ7OdwfdBpkSN0Dw-3GqJm'
  },
  {
    id: 4,
    title: 'Pengumuman Jadwal Ujian Akhir Semester',
    summary: 'Disampaikan kepada seluruh siswa bahwa ujian akhir semester akan dilaksanakan mulai tanggal yang ditentukan.',
    date: '9 Oktober 2023',
    category: 'Akademik',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTSawCJph-OTTzTAsr_risz7L_ROcSWm9J4KFD5GgrQ2sGkJ9lfeleODS-i0ydlmu6jR-qcMU-vF_Wfi-eT5CKHMHNzM7FK5w4qGNfeWkPu0jiwtmqE84Wq6LshMalBkXfJOxNC9NbF7BjZmQG1wmAFSPbfrnhBqQcDVUY5-iKXtZDPczfln61u7HLn1YeGuRedXHI55NuSvGAGstJxwb73I9B_3i_74pUwLQO3RWi5grQuWx8VC3ZpFJIzpyDX3D6PNwVOotslA_m'
  },
  {
    id: 5,
    title: 'Kegiatan Belajar Mengajar Kembali Normal',
    summary: 'Sesuai dengan edaran terbaru, kegiatan belajar mengajar di sekolah akan kembali berjalan normal.',
    date: '5 Oktober 2023',
    category: 'Akademik',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZcUyCr-2nBTqGqCGb3XoQQZ8xDXBG2xMTJt_pztdup9rg_EmzaLciciPS7isK63Vgf2i5wryRYcDow1uZPmQlwmE9KnPcdNQerh0kFfawR6dbtEuE1tokcZAwPd7wcVgfZcYO-jjWXzML4f1YocX2JxHyxXDJ6qesYJ52tT-YaWg6FHono6VI-gxHDrLxj14hlGiL7m1ivgUEk99bXzAzQxpWdul0Ph8UFXlbf17olNStibNTtZiFI6CfH2mR5Zur-HTYFXVbZNgi'
  },
  {
    id: 6,
    title: 'Tim Basket Sekolah Juarai Turnamen Antar Sekolah',
    summary: 'Kemenangan gemilang diraih oleh tim basket putra sekolah dalam pertandingan final turnamen antar sekolah.',
    date: '2 Oktober 2023',
    category: 'Prestasi',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFZnc_yK63jgGJ769hIR2ow-Sgk5rdiaMQxzDlVFw7JqC6neSi7WesiiO06ySui-PA141yh0ebWVRT7Rw8ALRmHbiCGCaEhF1qcgIP5Tu9bK05s042w_roY1lQfHZVP2AR_KSmtJhDjhzFq1cBXY4wP87KN4dkKUJZAVQRl83SRQm853Jug005-p32ZD2FUHRVF9PvnSvT5Y4803gIACeW3Uy4pOSgC6c5sizsL9eEKr3BmedqActMcHEbnNHxqvBSeNf90ZJ8VB1z'
  }
];

const categories = ['Semua', 'Akademik', 'Acara Sekolah', 'Prestasi'];

const NewsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredNews = newsData.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'Semua' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full min-h-screen bg-background-light dark:bg-background-dark font-body text-slate-900 dark:text-slate-100 pb-20">

      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">

          {/* Page Heading */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black font-display text-primary-dark dark:text-primary-light tracking-tight mb-4">
              Berita & Pengumuman
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Ikuti perkembangan terbaru, prestasi santri, dan agenda kegiatan di Khoiru Ummah Semarang.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">

            {/* SearchBar */}
            <div className="w-full flex-grow relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-xl leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
                placeholder="Cari berita atau pengumuman..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Chips */}
            <div className="flex w-full md:w-auto gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex h-10 cursor-pointer shrink-0 items-center justify-center gap-x-2 rounded-xl px-5 text-sm font-bold transition-all whitespace-nowrap ${activeCategory === cat
                      ? 'bg-primary-dark text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* News Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence>
              {filteredNews.map((item) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={item.id}
                  className="flex flex-col gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div
                    className="w-full aspect-video bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url("${item.image}")` }}
                  ></div>

                  <div className="p-5 flex flex-col gap-3 flex-grow">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary-dark bg-primary-light px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                      <div className="flex items-center text-slate-400 text-xs gap-1">
                        <Calendar size={12} />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white leading-tight group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors">
                      {item.title}
                    </h2>

                    <p className="text-sm font-normal text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredNews.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <p>Tidak ada berita yang ditemukan.</p>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 pt-8">
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-dark text-white font-bold transition-colors shadow-md">1</button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors">2</button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors">3</button>
            <span className="flex h-10 w-10 items-center justify-center text-slate-400">...</span>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors">10</button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NewsPage;
