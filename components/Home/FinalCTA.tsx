import React from 'react';

interface FinalCTAProps {
  onOpenPSB?: () => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenPSB }) => {
  return (
    <section className="py-16 md:py-24 bg-primary-dark text-center">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
          Siap Menjadi Bagian dari Generasi Qur'ani?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-zinc-300 font-body">
          Ayo bergabung dengan Khoiru Ummah. Pendaftaran santri baru telah dibuka.
        </p>
        <div className="mt-8">
          <button
            onClick={onOpenPSB}
            className="bg-primary-light px-8 py-4 text-base font-bold text-primary-dark rounded-lg shadow-xl hover:brightness-110 transition-all duration-300"
          >
            Daftar Sekarang
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
