import React, { useState } from 'react';
import {
    CheckCircle,
    HelpCircle,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, AnimatePresence } from 'framer-motion';

const Biaya: React.FC = () => {
    // State to track which package details are open
    const [openDetails, setOpenDetails] = useState<string | null>(null);

    const toggleDetails = (id: string) => {
        setOpenDetails(openDetails === id ? null : id);
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-body text-slate-800 dark:text-slate-200">
            <div className="container mx-auto px-4 md:px-12 lg:px-16 py-12">

                {/* Header */}
                <header className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-dark dark:text-primary-light mb-4">Biaya Pendidikan</h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                        Investasi terbaik untuk masa depan buah hati Anda. Transparan, terjangkau, dan penuh keberkahan.
                    </p>
                </header>

                {/* Pricing Cards */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">

                    {/* SD Tahfidz */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg flex flex-col overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow duration-300">
                        <div className="p-6 bg-primary-light/20 dark:bg-primary-light/10">
                            <h2 className="text-2xl font-bold font-display text-primary-dark dark:text-primary-light">SD Tahfidz</h2>
                            <p className="text-slate-600 dark:text-slate-400 text-sm">Fullday School (Putra/Putri)</p>
                        </div>
                        <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                                <div className="mb-6">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Uang Pangkal (Sekali)</p>
                                    <p className="text-4xl font-bold font-display text-slate-900 dark:text-white">Rp 8.500.000</p>
                                </div>
                                <div className="mb-6">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">SPP Bulanan</p>
                                    <p className="text-3xl font-bold font-display text-slate-900 dark:text-white">Rp 650.000</p>
                                </div>
                                <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                                    <button
                                        onClick={() => toggleDetails('sd')}
                                        className="w-full flex justify-between items-center text-slate-500 dark:text-slate-400 hover:text-primary-dark dark:hover:text-primary-light transition-colors focus:outline-none"
                                    >
                                        <span className="text-sm font-medium">Termasuk dalam paket</span>
                                        {openDetails === 'sd' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                    </button>
                                    <AnimatePresence>
                                        {openDetails === 'sd' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Seragam 4 Stel</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Buku Paket & Modul Tahfidz</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Makan Siang & Snack</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Kegiatan Ekstrakurikuler</li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                            <a href="#" className="mt-8 block w-full text-center bg-transparent border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white dark:border-primary-light dark:text-primary-light dark:hover:bg-primary-light dark:hover:text-primary-dark font-semibold py-3 px-6 rounded-xl transition-colors duration-300">
                                Download Rincian PDF
                            </a>
                        </div>
                    </div>

                    {/* SMP Pondok Putri */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl flex flex-col overflow-hidden border-2 border-primary-dark dark:border-primary-light transform md:-translate-y-4 z-10">
                        <div className="p-6 bg-primary-dark dark:bg-primary-light">
                            <h2 className="text-2xl font-bold font-display text-white dark:text-primary-dark">SMP Pondok Putri</h2>
                            <p className="text-white/80 dark:text-primary-dark/80 text-sm">Boarding School (Khusus Putri)</p>
                        </div>
                        <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                                <div className="mb-6">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Uang Pangkal (Sekali)</p>
                                    <p className="text-4xl font-bold font-display text-slate-900 dark:text-white">Rp 11.500.000</p>
                                </div>
                                <div className="mb-6">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">SPP + Asrama</p>
                                    <p className="text-3xl font-bold font-display text-slate-900 dark:text-white">Rp 1.450.000</p>
                                </div>
                                <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                                    <button
                                        onClick={() => toggleDetails('smp')}
                                        className="w-full flex justify-between items-center text-slate-500 dark:text-slate-400 hover:text-primary-dark dark:hover:text-primary-light transition-colors focus:outline-none"
                                    >
                                        <span className="text-sm font-medium">Termasuk dalam paket</span>
                                        {openDetails === 'smp' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                    </button>
                                    <AnimatePresence>
                                        {openDetails === 'smp' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Asrama & Laundry</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Makan 3x Sehari</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Kitab & Seragam</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Program Tahfidz Intensif</li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                            <a href="#" className="mt-8 block w-full text-center bg-primary-dark text-white hover:bg-primary-800 dark:bg-primary-light dark:text-primary-dark dark:hover:bg-primary-light/90 font-semibold py-3 px-6 rounded-xl transition-colors duration-300">
                                Download Rincian PDF
                            </a>
                        </div>
                    </div>

                    {/* SMA Pondok Putri */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg flex flex-col overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow duration-300">
                        <div className="p-6 bg-primary-light/20 dark:bg-primary-light/10">
                            <h2 className="text-2xl font-bold font-display text-primary-dark dark:text-primary-light">SMA Pondok Putri</h2>
                            <p className="text-slate-600 dark:text-slate-400 text-sm">Boarding School (Khusus Putri)</p>
                        </div>
                        <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                                <div className="mb-6">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Uang Pangkal (Sekali)</p>
                                    <p className="text-4xl font-bold font-display text-slate-900 dark:text-white">Rp 12.500.000</p>
                                </div>
                                <div className="mb-6">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">SPP + Asrama</p>
                                    <p className="text-3xl font-bold font-display text-slate-900 dark:text-white">Rp 1.650.000</p>
                                </div>
                                <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                                    <button
                                        onClick={() => toggleDetails('sma')}
                                        className="w-full flex justify-between items-center text-slate-500 dark:text-slate-400 hover:text-primary-dark dark:hover:text-primary-light transition-colors focus:outline-none"
                                    >
                                        <span className="text-sm font-medium">Termasuk dalam paket</span>
                                        {openDetails === 'sma' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                    </button>
                                    <AnimatePresence>
                                        {openDetails === 'sma' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Persiapan Kuliah/PTN</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Asrama & Laundry</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Makan 3x Sehari</li>
                                                    <li className="flex items-start gap-2"><CheckCircle size={16} className="text-primary-light mt-0.5" /> Sanad Tahfidz (Bagi yang mampu)</li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                            <a href="#" className="mt-8 block w-full text-center bg-transparent border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white dark:border-primary-light dark:text-primary-light dark:hover:bg-primary-light dark:hover:text-primary-dark font-semibold py-3 px-6 rounded-xl transition-colors duration-300">
                                Download Rincian PDF
                            </a>
                        </div>
                    </div>

                </section>

                {/* Scholarship & FAQ */}
                <section className="grid grid-cols-1 lg:grid-cols-5 gap-12">

                    {/* Scholarship */}
                    <div className="lg:col-span-2 bg-primary-dark dark:bg-slate-900 dark:border dark:border-primary-light rounded-2xl p-8 text-white dark:text-slate-200 shadow-xl">
                        <h2 className="text-3xl font-bold font-display mb-6 text-primary-light">Program Beasiswa</h2>
                        <ul className="space-y-6">
                            <li className="flex items-start">
                                <CheckCircle className="text-primary-light mr-3 w-6 h-6 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg">Beasiswa Tahfidz</h3>
                                    <p className="text-white/80 dark:text-slate-400 text-sm mt-1 leading-relaxed">Potongan SPP 50% - 100% bagi yang memiliki hafalan mutqin minimal 5 Juz.</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <CheckCircle className="text-primary-light mr-3 w-6 h-6 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg">Beasiswa Yatim/Dhuafa</h3>
                                    <p className="text-white/80 dark:text-slate-400 text-sm mt-1 leading-relaxed">Diperuntukkan bagi calon santri yatim/piatu atau dari keluarga prasejahtera.</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <CheckCircle className="text-primary-light mr-3 w-6 h-6 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg">Beasiswa Prestasi Akademik</h3>
                                    <p className="text-white/80 dark:text-slate-400 text-sm mt-1 leading-relaxed">Bagi calon santri dengan nilai raport atau prestasi lomba akademik/non-akademik.</p>
                                </div>
                            </li>
                        </ul>
                        <p className="mt-8 text-xs text-white/60 dark:text-slate-500 italic">*Kuota beasiswa terbatas dan melalui proses seleksi administrasi serta wawancara.</p>
                    </div>

                    {/* FAQ */}
                    <div className="lg:col-span-3">
                        <h2 className="text-3xl font-bold font-display mb-6 text-primary-dark dark:text-primary-light flex items-center">
                            <HelpCircle className="text-primary-light mr-3 w-8 h-8" />
                            Pertanyaan Umum Seputar Biaya
                        </h2>
                        <div className="space-y-4">
                            <Accordion type="single" collapsible className="w-full space-y-4">
                                <AccordionItem value="item-1" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-6">
                                    <AccordionTrigger className="hover:no-underline font-semibold text-slate-900 dark:text-white text-lg py-4">
                                        Apakah biaya bisa dicicil?
                                    </AccordionTrigger>
                                    <AccordionContent className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed pb-4">
                                        Ya, Uang Pangkal dapat diangsur sebanyak 3x selama semester pertama. Detail teknis akan dijelaskan saat proses daftar ulang.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-2" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-6">
                                    <AccordionTrigger className="hover:no-underline font-semibold text-slate-900 dark:text-white text-lg py-4">
                                        Apakah ada biaya tambahan lain selama tahun ajaran?
                                    </AccordionTrigger>
                                    <AccordionContent className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed pb-4">
                                        Ada beberapa biaya insidental seperti kegiatan outing class, wisuda tahfidz, atau study tour. Seluruhnya akan diinformasikan jauh hari kepada orang tua.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-3" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-6">
                                    <AccordionTrigger className="hover:no-underline font-semibold text-slate-900 dark:text-white text-lg py-4">
                                        Bagaimana mekanisme pengajuan beasiswa?
                                    </AccordionTrigger>
                                    <AccordionContent className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed pb-4">
                                        Orang tua dapat mengisi formulir pengajuan beasiswa saat pendaftaran, melampirkan dokumen pendukung (surat keterangan tidak mampu, sertifikat hafalan, atau piagam prestasi), dan mengikuti wawancara.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </div>

                </section>

            </div>
        </div>
    );
};

export default Biaya;
