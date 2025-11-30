import React, { useState } from 'react';
import { MessageCircle, User, GraduationCap, Users, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type TestimonialCategory = 'Semua' | 'Orang Tua' | 'Siswa' | 'Alumni';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  category: TestimonialCategory;
  content: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'Orang Tua Siswa, Angkatan 2023',
    category: 'Orang Tua',
    content: '"Lingkungan belajar di sini sangat mendukung. Guru-gurunya tidak hanya mengajar, tetapi juga membimbing anak saya untuk menemukan potensinya."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDncMPVWAQ0JRFkHZaZQI5hBdYQn34_ZHW7VEGLdQVUykwhe5StGQpW8pvSIEY0sTf_6auV3cOD3QF9JSAghtxAK5NPOImlCJnd09KBvgalIvMK6UcVwTpRFO0KCLEPoUt6AVQu9yBzRqfEC0RLK-84Xg4k9UOXW3rh8POrJtWobpAkH51vBjqUWt9CdYm42i508lMVcxdrdnNOHlwxOe6cV6jjnArdEhovAkQjuCbHEbS_8TVPp-l6e-n1zvcTlvWwC17-epoyE9Lx'
  },
  {
    id: 2,
    name: 'Siti Aminah',
    role: 'Siswa, Kelas 12',
    category: 'Siswa',
    content: '"Saya suka sekali dengan kegiatan ekstrakurikulernya! Banyak pilihan dan semuanya seru. Saya jadi punya banyak teman dan pengalaman baru."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCaYAq6cDmZ-XxDZUfwzKSSx51LX4nnpVFLvNuYsiCTJMVuOJ8dlpBEGx3ttZdkMktgm8bN01J2aNE6hVqGufncDEyXCFoOEu1xQY7CqogDyZlb-qbZPyKR2wObi3CB9_vTwDxBVSWRVA_IaUPFPUL08yuISibKvM7MjITVjIBgn8ou8Eess4l6UD4Bi3Z4QPLumhTH63hT0tCiyXilmAcgNfPws9OD_LuTfkQ0FlGvgSqdtpUcEdi-s8O91cW3VXiKFhQuOEiaGSb'
  },
  {
    id: 3,
    name: 'Rizky Pratama',
    role: 'Alumni, Angkatan 2018',
    category: 'Alumni',
    content: '"Fondasi pendidikan yang saya dapatkan di sini sangat kuat. Saya merasa lebih siap menghadapi tantangan di dunia perkuliahan dan karir."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA76unDliYPC0SMfRsM1q5BO6NyDAl24CyFdA9tEKHovsVUU8-4RmKIP1klKvb4yZmdZwd6UliehR5xnAhPmRng-9bMbbtBW3z5D5aj3pGj393L36bRNNxkgQ_P7TncfTCkfnQVR8TCKS4Uf1vAmCP8NdJvAroXskahi8NhthLxtpC2wNxP-gVY0_rq3y-rYDw5adXpzU-y3_EUqDyGI1wvBwgGdyYVRK7nwFDs4VqY1RRBGoolmdf9cI2qRTqP7OFoj9_fEU2a6yn'
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    role: 'Orang Tua Siswa',
    category: 'Orang Tua',
    content: '"Fasilitas sekolah sangat lengkap dan modern. Komunikasi antara sekolah dan orang tua juga sangat baik dan transparan."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwVB1SYxlDdcMprnRhF5M8dtWyoZXhJ_tORcX3ilHMd3oGYvLcBoGUapTTm5L6KvU6Y8a_d_2drzgmScsy_rR8qeGqfTccwE6Pk1vVXJLDf4rMTGud3U-ZOWX826qoJphpvAO_NWTXwLuCX79Rzlp4ma51bWqIPW9_7a5dVYaL_y3Qu8aRHqgEf1LyG4qJkcFTKOVX33Ir6n20OGgbb660tQ4rr_p6TGnEhgGQeUyOSHqCqsT54pmhc8NwtYxTBdy4A7PTik0NZaMP'
  },
  {
    id: 5,
    name: 'Ahmad Fauzi',
    role: 'Siswa, Kelas 10',
    category: 'Siswa',
    content: '"Awalnya saya kira akan sulit beradaptasi, tapi ternyata teman-teman dan guru di sini sangat ramah. Saya merasa diterima dengan baik."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAO6ahHnuQOfDprpSmEjGZZ6Bbsr02koJ2kt9QY_rO5MJVyK6oK7cwxyrhxN3Sfw2hv33BlDZUJ8Rirsy4az7CdFYSwa0JrLo0KkX7BWGn-EAL1pkSXoeRNjARndPUTyM6Mx3SnQVBoopm6cFIGEtrOmS827bfZz2U_YFCdKCIPmzGQw2tW2BHK9yx0rAW8Xeu7YkfC58V6-dS7npvqkM9PGoYWtBTMlq6YjzUfq5dFhLQexFOGYj1xfmP9dodtNsyp-bhW91royBc'
  },
  {
    id: 6,
    name: 'Citra Kirana',
    role: 'Alumni, Angkatan 2015',
    category: 'Alumni',
    content: '"Sekolah ini mengajarkan saya tentang kepemimpinan dan kerja tim, skill yang sangat berharga di dunia kerja saat ini. Saya bangga menjadi alumni."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-MsjAHpUObeK1SBG4mD_qjX1p3el6Rrd8bxdHd4syBV0C2DHUayOUTLTFUMvMpJwXsC3XPsecTvXWBr7mUMLOeLURTtyzkh7vWzo80PhZjRtwNAZKT6M51KcwIOhQifa9dQ9og0A0GM6114wjwu1T3wK660WstvhiXtrLahrEKd9qI164qk8BT94zBRBMFZOltWm955DyW6A1NodbbsnWzojFVbLxd3ky-KoK67OFui2l-Q4KZEi7NsdFv5qBzt-_F2M1vEUZ3drY'
  }
];

const AllTestimonials: React.FC = () => {
  const [filter, setFilter] = useState<TestimonialCategory>('Semua');

  const filteredTestimonials = filter === 'Semua'
    ? testimonials
    : testimonials.filter(t => t.category === filter);

  return (
    <div className="w-full min-h-screen bg-background-light dark:bg-background-dark font-body">

      {/* Hero Section */}
      <section className="w-full py-16 md:py-24 lg:py-32 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <div className="flex max-w-3xl mx-auto flex-col gap-4">
            <h1 className="text-4xl font-display font-black leading-tight tracking-tighter sm:text-5xl md:text-6xl text-slate-900 dark:text-white">
              Apa Kata Mereka Tentang <span className="text-primary-dark dark:text-primary-light">Sekolah Kami?</span>
            </h1>
            <h2 className="text-base md:text-lg font-normal leading-normal text-slate-600 dark:text-slate-400">
              Dengarkan cerita sukses dan pengalaman berharga dari para siswa, orang tua, dan alumni yang telah menjadi bagian dari komunitas kami yang solid dan suportif.
            </h2>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">

          {/* Filter Section */}
          <div className="mx-auto flex max-w-lg flex-col items-center gap-4 mb-12">
            <h4 className="text-sm font-bold uppercase leading-normal tracking-widest text-primary-dark dark:text-primary-light">Filter Testimoni</h4>
            <div className="flex w-full rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              {['Semua', 'Orang Tua', 'Siswa', 'Alumni'].map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category as TestimonialCategory)}
                  className={`flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-lg px-2 py-2 text-sm font-bold leading-normal transition-all duration-200 ${filter === category
                      ? 'bg-white dark:bg-slate-700 text-primary-dark dark:text-primary-light shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                >
                  <span className="truncate">{category}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Testimonials Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence>
              {filteredTestimonials.map((testimonial) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={testimonial.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-primary-dark/5 dark:hover:shadow-primary-light/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="size-12 rounded-full bg-cover bg-center border-2 border-primary-light"
                      style={{ backgroundImage: `url('${testimonial.image}')` }}
                    ></div>
                    <div>
                      <p className="text-base font-bold font-display text-slate-900 dark:text-white">{testimonial.name}</p>
                      <p className="text-sm font-normal text-primary-dark dark:text-primary-light">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-base font-normal text-slate-600 dark:text-slate-400 italic leading-relaxed">
                    {testimonial.content}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-slate-50 dark:bg-slate-900/50 py-16 md:py-24 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-3xl bg-primary-dark p-8 text-center text-white md:p-12 shadow-2xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-light opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-light opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <h3 className="text-3xl font-bold font-display leading-tight tracking-tight md:text-4xl relative z-10">Siap Menjadi Bagian dari Komunitas Kami?</h3>
            <p className="max-w-2xl text-base font-normal text-white/80 relative z-10">
              Jelajahi fasilitas kami, temui para pengajar, dan rasakan langsung atmosfer belajar yang positif di sekolah kami. Jadwalkan kunjungan Anda hari ini!
            </p>
            <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row relative z-10">
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-8 bg-primary-light text-primary-dark text-base font-bold leading-normal tracking-[0.015em] hover:bg-white hover:text-primary-dark transition-colors shadow-lg">
                <span className="truncate">Daftar Sekarang</span>
              </button>
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-8 bg-white/10 text-white ring-1 ring-inset ring-white/30 text-base font-bold leading-normal tracking-[0.015em] hover:bg-white/20 transition-colors backdrop-blur-sm">
                <span className="truncate">Jadwalkan Tur</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AllTestimonials;
