import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import ScheduleVisitForm from './ScheduleVisitForm';

const Contact: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'message' | 'visit'>('message');
  return (
    <div className="w-full min-h-screen bg-background-light dark:bg-background-dark py-12 font-body text-slate-800 dark:text-slate-200">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary-light/20 text-primary-dark dark:text-primary-light px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Phone className="mr-2 h-4 w-4" />
            HUBUNGI KAMI
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-dark dark:text-primary-light mb-4">Kontak & Lokasi</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Punya pertanyaan seputar pendaftaran atau ingin berkunjung? Tim kami siap membantu Anda. Silakan isi formulir atau hubungi kontak di bawah.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

          {/* Contact Info Side */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800">
              <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-6">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="bg-primary-dark/10 dark:bg-primary-light/10 p-3 rounded-xl text-primary-dark dark:text-primary-light group-hover:bg-primary-dark group-hover:text-white transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Alamat Sekolah</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 leading-relaxed">
                      Jl. Pendidikan Islam No. 99, Kelurahan Sejuk, <br />
                      Kecamatan Harapan, Kota Khoiru Ummah Semarang, 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-primary-dark/10 dark:bg-primary-light/10 p-3 rounded-xl text-primary-dark dark:text-primary-light group-hover:bg-primary-dark group-hover:text-white transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Telepon / WhatsApp</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Admin SD: <a href="tel:+6281234567890" className="hover:text-primary-light">0812-3456-7890</a></p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Admin Pondok: <a href="tel:+6281298765432" className="hover:text-primary-light">0812-9876-5432</a></p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-primary-dark/10 dark:bg-primary-light/10 p-3 rounded-xl text-primary-dark dark:text-primary-light group-hover:bg-primary-dark group-hover:text-white transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Email</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1"><a href="mailto:info@khoiruummah.sch.id" className="hover:text-primary-light">info@khoiruummah.sch.id</a></p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm"><a href="mailto:psb@khoiruummah.sch.id" className="hover:text-primary-light">psb@khoiruummah.sch.id</a></p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-primary-dark/10 dark:bg-primary-light/10 p-3 rounded-xl text-primary-dark dark:text-primary-light group-hover:bg-primary-dark group-hover:text-white transition-colors">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Jam Operasional Kantor</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Senin - Jumat: 07.30 - 15.30 WIB</p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Sabtu: 08.00 - 12.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative shadow-lg border border-slate-200 dark:border-slate-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126907.08660321553!2d106.789139!3d-6.2293867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1647833000000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="School Map"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>

          {/* Form Side */}
          <div className="flex flex-col">
            <div className="flex gap-2 mb-6 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl self-start">
              <button
                onClick={() => setActiveTab('message')}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'message'
                  ? 'bg-white dark:bg-slate-700 text-primary-dark dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                <MessageSquare className="w-4 h-4" />
                Kirim Pesan
              </button>
              <button
                onClick={() => setActiveTab('visit')}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'visit'
                  ? 'bg-white dark:bg-slate-700 text-primary-dark dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                <Calendar className="w-4 h-4" />
                Jadwalkan Kunjungan
              </button>
            </div>

            {activeTab === 'message' ? (
              <Card className="shadow-xl border-t-4 border-t-primary-light bg-white dark:bg-slate-900 border-x-0 border-b-0 rounded-2xl">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white mb-6">Kirim Pesan</h3>
                  <form className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-bold text-slate-700 dark:text-slate-300">Nama Lengkap</label>
                        <input type="text" id="name" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all" placeholder="Bpk/Ibu..." />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-bold text-slate-700 dark:text-slate-300">No. WhatsApp</label>
                        <input type="tel" id="phone" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all" placeholder="08..." />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-slate-700 dark:text-slate-300">Email</label>
                      <input type="email" id="email" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all" placeholder="email@contoh.com" />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-bold text-slate-700 dark:text-slate-300">Perihal</label>
                      <div className="relative">
                        <select id="subject" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all appearance-none">
                          <option value="">-- Pilih Topik --</option>
                          <option value="psb_sd">Info Pendaftaran SD Tahfidz</option>
                          <option value="psb_smp">Info Pendaftaran SMP Pondok</option>
                          <option value="psb_sma">Info Pendaftaran SMA Pondok</option>
                          <option value="visit">Jadwal Kunjungan / Survei</option>
                          <option value="lainnya">Lainnya</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-bold text-slate-700 dark:text-slate-300">Pesan</label>
                      <textarea id="message" rows={5} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-transparent outline-none transition-all resize-none" placeholder="Tuliskan pertanyaan atau pesan Anda di sini..."></textarea>
                    </div>

                    <Button className="w-full py-6 text-lg font-bold bg-primary-dark hover:bg-primary-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all">
                      <Send className="w-5 h-5 mr-2" /> Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <ScheduleVisitForm />
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;