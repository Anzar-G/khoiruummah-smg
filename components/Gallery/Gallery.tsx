import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { cn } from '../../lib/utils';

// Gallery Data based on HTML
const galleryItems = [
  {
    id: 1,
    category: 'Acara Sekolah',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Upacara Bendera'
  },
  {
    id: 2,
    category: 'Fasilitas',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Laboratorium Sains'
  },
  {
    id: 3,
    category: 'Fasilitas',
    type: 'video',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Perpustakaan Sekolah (Video)'
  },
  {
    id: 4,
    category: 'Acara Sekolah',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Hari Olahraga Tahunan'
  },
  {
    id: 5,
    category: 'Fasilitas',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Gedung Sekolah'
  },
  {
    id: 6,
    category: 'Ekstrakurikuler',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Kegiatan Pramuka'
  },
  {
    id: 7,
    category: 'Prestasi',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Lomba Cerdas Cermat'
  },
  {
    id: 8,
    category: 'Fasilitas',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Ruang Kelas Modern'
  },
  {
    id: 9,
    category: 'Acara Sekolah',
    type: 'video',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Pentas Seni Akhir Tahun (Video)'
  },
  {
    id: 10,
    category: 'Prestasi',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Juara 1 Lomba Robotik'
  },
  {
    id: 11,
    category: 'Fasilitas',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Taman Sekolah'
  },
  {
    id: 12,
    category: 'Kegiatan Belajar',
    type: 'image',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxI34DSqICXbB-otxgAI9_RpSxleiZ-lNJ2K-nIQQq1OOx_7E7fs2U9ZMceMqhnDpD-57bKLs7db4SwaCErEAVhnFbOPOBVXi5uQPtjbjj3qvRPNoAhNWxR_8XxElSJ8V-hutkuLx6uQZoXgC1E0J47qJfn41yjjZ7G7w_fZxntkbUA-A1TBL-d4g_fK-8eNm69ofn8-8vMSCIOqZm01ybD_Bup7hEzV7x26RmdEwPAwrkcGE3RWpGoZvV2E0rBp2z2C1VJhWMa68q',
    title: 'Proses Belajar Mengajar'
  },
];

const categories = [
  'Semua',
  'Acara Sekolah',
  'Kegiatan Belajar',
  'Fasilitas',
  'Prestasi',
  'Ekstrakurikuler'
];

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === 'Semua'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length));
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setSelectedImageIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      if (e.key === 'ArrowLeft') setSelectedImageIndex((prev) => (prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, filteredItems.length]);

  return (
    <div className="w-full min-h-screen bg-background-light dark:bg-background-dark font-body text-slate-900 dark:text-slate-100">

      <main className="flex flex-col gap-6 py-8 md:py-12 px-4 sm:px-6 container mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 p-4">
          <h1 className="text-primary-dark dark:text-primary-light text-4xl md:text-5xl font-black tracking-tighter font-display">
            Galeri Foto & Video
          </h1>
        </div>

        {/* Filters */}
        <div className="flex gap-2 sm:gap-3 p-3 overflow-x-auto pb-6 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg px-5 text-sm font-bold transition-colors whitespace-nowrap",
                activeCategory === cat
                  ? "bg-primary-light text-primary-dark"
                  : "bg-primary-dark/10 dark:bg-primary-light/10 text-slate-600 dark:text-slate-300 hover:bg-primary-dark/20 dark:hover:bg-primary-light/20"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer bg-slate-200 dark:bg-slate-800"
              >
                <div
                  className="bg-cover bg-center absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url("${item.src}")` }}
                ></div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

                {/* Video Indicator */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 z-20">
                  <p className="text-white text-base font-bold leading-tight line-clamp-2 drop-shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination */}
        <div className="flex items-center justify-center p-4 mt-4 gap-2">
          <button className="flex size-10 items-center justify-center rounded-lg hover:bg-primary-dark/10 dark:hover:bg-primary-light/20 transition-colors">
            <ChevronLeft className="text-xl" />
          </button>
          <button className="text-sm font-bold leading-normal flex size-10 items-center justify-center text-primary-dark rounded-lg bg-primary-light">
            1
          </button>
          <button className="text-sm font-medium leading-normal flex size-10 items-center justify-center rounded-lg hover:bg-primary-dark/10 dark:hover:bg-primary-light/20 transition-colors">
            2
          </button>
          <button className="text-sm font-medium leading-normal flex size-10 items-center justify-center rounded-lg hover:bg-primary-dark/10 dark:hover:bg-primary-light/20 transition-colors">
            3
          </button>
          <span className="text-sm font-normal leading-normal flex size-10 items-center justify-center">...</span>
          <button className="text-sm font-medium leading-normal flex size-10 items-center justify-center rounded-lg hover:bg-primary-dark/10 dark:hover:bg-primary-light/20 transition-colors">
            8
          </button>
          <button className="flex size-10 items-center justify-center rounded-lg hover:bg-primary-dark/10 dark:hover:bg-primary-light/20 transition-colors">
            <ChevronRight className="text-xl" />
          </button>
        </div>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 p-2 bg-primary-light rounded-full text-black hover:bg-white transition-colors z-50"
            >
              <X size={24} />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-primary-dark/50 hover:bg-primary-dark text-white rounded-full transition-colors hidden md:block z-50"
            >
              <ArrowLeft size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredItems[selectedImageIndex].src}
                alt={filteredItems[selectedImageIndex].title}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-[-3rem] left-0 right-0 text-center text-white">
                <h3 className="text-xl font-bold">{filteredItems[selectedImageIndex].title}</h3>
              </div>
            </motion.div>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-primary-dark/50 hover:bg-primary-dark text-white rounded-full transition-colors hidden md:block z-50"
            >
              <ArrowRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Gallery;