import React, { useEffect, useRef } from 'react';
import { useInView, useMotionValue, animate } from 'framer-motion';

const AnimatedNumber = ({ value }: { value: number }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionValue, value, {
        duration: 2.5,
        ease: "circOut"
      });
      return controls.stop;
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = motionValue.on("change", (latest) => {
      if (ref.current) {
        // @ts-ignore
        ref.current.textContent = Math.floor(latest).toLocaleString();
      }
    });
    return unsubscribe;
  }, [motionValue]);

  return <span ref={ref} />;
};

const Stats: React.FC = () => {
  const stats = [
    { label: 'Santri Aktif', value: 2000, suffix: '+' },
    { label: 'Alumni Berprestasi', value: 500, suffix: '+' },
    { label: 'Tahun Pengalaman', value: 15, suffix: '+' },
    { label: 'Total Prestasi', value: 25, suffix: '+' },
  ];

  return (
    <section className="py-16 md:py-24 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-4 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors group">
              <p className="text-4xl lg:text-5xl font-display font-bold text-primary-dark dark:text-primary-light group-hover:scale-110 transition-transform duration-300">
                <AnimatedNumber value={stat.value} />{stat.suffix}
              </p>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400 font-body">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
