import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// Mock Data based on User's HTML
const activities = [
  {
    id: 1,
    title: 'Klub Robotik',
    description: 'Mengembangkan inovasi dan keterampilan problem-solving melalui teknologi robotika terkini.',
    category: 'Teknologi',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOzGU1bHLfUbTwS-DxxnwB0v9aFqn3R30c2irm1n4hvxH6vd3Y1oxvNFbzaS8CvnJ4pPvq7tAgrKLZce_ZjEnX4jRW9oZ9oK9-3tBkFMZ22d9tJrfoB_nnrNkPneTs0TPlyV_Q0YLYlwpqXnyf7cnC8uoTuRYBCv0-BRpWPzO_T_AYIKvNDfhXoGh6d69_c-GdcYl30Q0KVRHcZ2-JBg8BCczFjkmmmeklbRXy89-4udzzDEQEoqubonogxOEZ6cyhH5YS8qCkUGTi'
  },
  {
    id: 2,
    title: 'Tim Basket Putra',
    description: 'Membangun sportivitas, kerja sama tim, dan kebugaran fisik di lapangan basket.',
    category: 'Olahraga',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvttYVc4JYctD8mTZYTuZyzo-pubKiGEmJZDTjDVX_oCJ7r5UGvTsSgyNP8IbOShQd9j7Bc8_k4kRQiY1FRLg2fuPjrpz14rFNqtVVOADoNI0WU9kmvs1-XuoC6GMhVnhysQxHHhKxyafSaIRS1NmtR_5eghFX0MjfU8Jv0W8FQ901XHkT9U0Rz9HP_GsajVKyL7tAf2peXV93CjysDUFXooQOrNFEyrbQKXzNSUHLgWmEMIWj6FRvij7no4cpZxV6U2RYW_899N2l'
  },
  {
    id: 3,
    title: 'Paduan Suara',
    description: 'Mengekspresikan bakat musik dan harmoni melalui latihan vokal bersama.',
    category: 'Seni',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4vHu6Omf3mly1oaOlAyp89sP82njDJItHPMKHvGvXmVzNwTRGGjQ_48U87Jl54VL1H5Xu-smnsjFCpny5fupRmjJovCr0H3NiTShDByabIM8k7ALTLQnxSBbpVYKCpuxyaaPsB8-q3f_O_gWbKlPpwsQ4_nxjkvu-JsTKp2JGeUShQCa5KGb7TUUfCACR4PNuQI0kyy-zTAZjz3hXBnoCWVXMbpgeznTSF4dNzRUa393tjyK0KgMGBglDY-TzLFg8ISG9W5j2F1bI'
  },
  {
    id: 4,
    title: 'Klub Sains',
    description: 'Menjelajahi dunia sains melalui eksperimen dan proyek penelitian yang menarik.',
    category: 'Akademik',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmhRFO0VprY391J0WxsWq7HljIUx38ayQDu9HGVYLGldDrjBHz1c76ziLKPC0O73FwZo03rxjOf-ZQ-AfB5Xh-uEJN1MWfzil1kRSiw_x6a5uO0bsXF54wQfVbREMHBPG5QWNlJUjOXhzw-NpLiHGWTEX2h6NT32maLQpv011LGf0_-x0mz4UxCESyMu4qmj2oIttz6VxM5FC2DPWwvLoGWrrEFpumLhnJb3SlROWWqdctia0KKhY3iT22SbxkU7Qw8NWGZm-gQ4Qw'
  },
  {
    id: 5,
    title: 'Fotografi',
    description: 'Mengasah kreativitas visual dan teknik pengambilan gambar untuk menangkap momen berharga.',
    category: 'Seni',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7rKB9tsvtGOkZv6NZAwRFSMz_rG-xCvV4oV2QozmKBj0byBikARDFJ4KUz_vS0s16eZtrTRSqYcBfCuJhRBh4V0d7wYqFit1gG16TZmkAeNWQzq3vRh0wMelUNrXOgKKx8Vwuj_Se268fqjZAF9AwNNSW7DwwgepQzKUs9dibDPV8yAwvrvGUib04hazGGF4QDWXEYOISHi01A5Vivq_xpjkAXWzn9oECLpgVJnLprRMzAhrGJj-3gOY1ZggV5Pnc5dfY19Pg5J0z'
  },
  {
    id: 6,
    title: 'Pramuka',
    description: 'Membentuk karakter, kemandirian, dan keterampilan bertahan hidup di alam terbuka.',
    category: 'Kepemimpinan',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAN4g1bQFOmQW3zFzKm1y6UI1PcIqto2w2ovl0gFxKrxaOdHsFYbc6XUx8FwlU3bfQpDvjZfCk3DGoW-rU0xfLjnaicoZ9To-3pMPcWtKCvWjUC_Ym4J_7jxaiNKoOWA4OylyUjItFOQAjucngZqXEOHUWDvVLxjQgq9jwG8PdiHClOPXr4Rpt87Jowy-gZYtbwMG1qrViRcHfBVxf0ook3k3mskPILA1CSDYeQpfG0ih3rB8hDB5HWpcXNcvc0kki9KvQpBmtzuNTu'
  }
];

const categories = ['Semua', 'Olahraga', 'Seni', 'Akademik', 'Teknologi', 'Kepemimpinan'];

const Extracurricular: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredActivities = activeCategory === 'Semua'
    ? activities
    : activities.filter(item => item.category === activeCategory);

  return (
    <div className="w-full bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-gray-200 pb-20">

      {/* Hero Section */}
      <div className="py-10 px-4">
        <div
          className="flex min-h-[480px] flex-col gap-8 rounded-2xl items-center justify-center p-4 bg-cover bg-center bg-no-repeat relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAiuZo9kCVSbQKfP0T4DVfvM8-j2wvsrkFHvo-YqhgDWAM-f1Y67mzOpxm0JgI12UKWoKFSlwpbvc4bRgMwriY9k3wwL9PbWW0A1zlVP1wAx806u7yzfh-XNU773RD0fKhxe4JJpEGa9PtSqxJCJ4WmNejGm7gNS8Uf66bKdAOayMbVNV-K-0wl2N6da20SYMuD3Hj16wO8T95s9vjW_z_pC311mY6tHoph7PbuXxa5vTXSbFXR6_5xCNSWV1za22rwax1gx2XQ7Mei")`
          }}
        >
          <div className="flex flex-col gap-2 text-center max-w-2xl relative z-10">
            <h1 className="text-white text-5xl font-black leading-tight tracking-tight">
              Temukan Bakat dan Minatmu
            </h1>
            <h2 className="text-gray-200 text-base font-normal leading-normal">
              Jelajahi beragam kegiatan ekstrakurikuler kami yang dirancang untuk mendukung pengembangan holistik setiap siswa, dari olahraga hingga seni dan teknologi.
            </h2>
          </div>
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary-dark text-white text-base font-bold leading-normal tracking-wide hover:bg-primary-light hover:text-primary-dark transition-colors duration-300 relative z-10">
            <span className="truncate">Lihat Semua Kegiatan</span>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <h2 className="text-primary-dark dark:text-primary-light text-2xl font-bold leading-tight tracking-tight px-4 pb-3 pt-5">
          Jelajahi Kegiatan Kami
        </h2>

        {/* Filter Chips */}
        <div className="flex gap-3 p-3 flex-wrap pr-4 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex h-8 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full pl-4 pr-4 transition-colors text-sm font-medium leading-normal ${activeCategory === cat
                  ? 'bg-primary-dark text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-300 hover:bg-primary-light/20 dark:hover:bg-slate-700'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4"
        >
          <AnimatePresence>
            {filteredActivities.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={item.id}
                className="flex flex-col gap-3 pb-3 bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 border border-slate-100 dark:border-slate-800 group"
              >
                <div
                  className="w-full aspect-video bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url("${item.image}")` }}
                ></div>
                <div className="p-4 flex flex-col flex-grow relative bg-white dark:bg-slate-900">
                  <p className="text-lg font-bold leading-normal text-primary-dark dark:text-primary-light">
                    {item.title}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal mt-1 mb-3">
                    {item.description}
                  </p>
                  <a className="mt-auto inline-flex items-center text-sm font-bold text-primary-dark dark:text-primary-light hover:underline gap-1" href="#">
                    Pelajari Lebih Lanjut <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

    </div>
  );
};

export default Extracurricular;