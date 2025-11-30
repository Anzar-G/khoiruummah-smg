import React, { useState } from 'react';
import { Calendar, Clock, Users, User, Phone, Send } from 'lucide-react';

const ScheduleVisitForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        time: '',
        visitors: 1,
        purpose: 'Kunjungan Umum'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission (e.g., send to WhatsApp or API)
        const message = `Halo, saya ${formData.name} ingin menjadwalkan kunjungan pada ${formData.date} jam ${formData.time} untuk ${formData.visitors} orang. Tujuan: ${formData.purpose}.`;
        const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
            <div className="mb-6">
                <h3 className="text-xl md:text-2xl font-bold font-display text-slate-900 dark:text-white mb-2">Jadwalkan Kunjungan</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Silakan isi formulir di bawah ini untuk menjadwalkan kunjungan ke sekolah kami.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <User size={16} className="text-primary-dark dark:text-primary-light" /> Nama Lengkap
                    </label>
                    <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all text-sm"
                        placeholder="Masukkan nama lengkap"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <Phone size={16} className="text-primary-dark dark:text-primary-light" /> Nomor WhatsApp
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all text-sm"
                        placeholder="Contoh: 08123456789"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                            <Calendar size={16} className="text-primary-dark dark:text-primary-light" /> Tanggal
                        </label>
                        <input
                            type="date"
                            name="date"
                            required
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all text-sm"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                            <Clock size={16} className="text-primary-dark dark:text-primary-light" /> Waktu
                        </label>
                        <input
                            type="time"
                            name="time"
                            required
                            value={formData.time}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all text-sm"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                            <Users size={16} className="text-primary-dark dark:text-primary-light" /> Jumlah Pengunjung
                        </label>
                        <input
                            type="number"
                            name="visitors"
                            min="1"
                            max="10"
                            required
                            value={formData.visitors}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all text-sm"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                            Tujuan
                        </label>
                        <select
                            name="purpose"
                            value={formData.purpose}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all text-sm"
                        >
                            <option value="Kunjungan Umum">Kunjungan Umum</option>
                            <option value="Pendaftaran Santri">Pendaftaran Santri</option>
                            <option value="Konsultasi Pendidikan">Konsultasi Pendidikan</option>
                            <option value="Lainnya">Lainnya</option>
                        </select>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary-dark hover:bg-primary-800 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-4"
                >
                    <Send size={18} />
                    Kirim Jadwal via WhatsApp
                </button>
            </form>
        </div>
    );
};

export default ScheduleVisitForm;
