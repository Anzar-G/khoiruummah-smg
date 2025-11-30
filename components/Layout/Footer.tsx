import React from 'react';
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin, GraduationCap } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 dark:bg-black text-zinc-300 font-body">
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-primary-light rounded-md">
                <GraduationCap className="h-6 w-6 text-primary-dark" />
              </div>
              <span className="font-display font-bold text-xl text-white">Khoiru Ummah</span>
            </div>
            <p className="mt-4 text-zinc-400 leading-relaxed">
              Mendidik generasi Qur'ani yang cerdas, berakhlak mulia, dan siap berkontribusi untuk umat dan bangsa.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Instagram size={24} /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Facebook size={24} /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Youtube size={24} /></a>
            </div>
          </div>

          {/* Jenjang */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-display">Jenjang Pendidikan</h3>
            <ul className="space-y-3">
              <li><a className="text-zinc-400 hover:text-white transition-colors" href="#">SD Tahfidz</a></li>
              <li><a className="text-zinc-400 hover:text-white transition-colors" href="#">SMP Boarding School</a></li>
              <li><a className="text-zinc-400 hover:text-white transition-colors" href="#">SMA Pondok Putri</a></li>
              <li><a className="text-zinc-400 hover:text-white transition-colors" href="#">Program Takhassus</a></li>
            </ul>
          </div>

          {/* Tautan Cepat */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-display">Tautan Cepat</h3>
            <ul className="space-y-3">
              <li><a className="text-zinc-400 hover:text-white transition-colors" href="#psb">Pendaftaran (PSB)</a></li>
              <li><a className="text-zinc-400 hover:text-white transition-colors" href="#">Kalender Akademik</a></li>
              <li><a className="text-zinc-400 hover:text-white transition-colors" href="#">Prestasi Santri</a></li>
              <li><a className="text-zinc-400 hover:text-white transition-colors" href="#">Lowongan Karir</a></li>
            </ul>
          </div>

          {/* Hubungi Kami */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-display">Hubungi Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-light mt-1 h-5 w-5 flex-shrink-0" />
                <span className="text-zinc-400">Jl. Pendidikan Islam No. 99, Kecamatan Sejuk, Kota Harapan, 12345</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-primary-light mt-1 h-5 w-5 flex-shrink-0" />
                <span className="text-zinc-400">(021) 555-0123</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-primary-light mt-1 h-5 w-5 flex-shrink-0" />
                <span className="text-zinc-400">info@albayan.sch.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} Khoiru Ummah. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;