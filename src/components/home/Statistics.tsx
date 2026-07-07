'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Users, Award, GraduationCap, BookOpen, Clock } from 'lucide-react';

const stats = [
  { icon: Users, value: 5000, suffix: '+', label: 'Students Enrolled', color: 'text-primary' },
  { icon: Award, value: 100, suffix: '+', label: 'Top Position Holders', color: 'text-secondary' },
  { icon: GraduationCap, value: 25, suffix: '+', label: 'Experienced Teachers', color: 'text-accent' },
  { icon: BookOpen, value: 95, suffix: '%', label: 'Success Rate', color: 'text-purple-600' },
  { icon: Clock, value: 15, suffix: '+', label: 'Years Experience', color: 'text-primary' },
];

export const Statistics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative my-16 h-[250px] py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-purple-800" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-32 h-32 border-2 border-white rounded-lg rotate-45" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 border-2 border-white rounded-full" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl  lg:text-5xl font-bold text-white font-heading mb-4">
           <br/> Our Achievements
          </h2>
          <div className="w-24 h-1 bg-white rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <stat.icon size={32} className="text-white" />
              </div>
              <AnimatedCounter
                end={stat.value}
                suffix={stat.suffix}
                className="text-3xl md:text-4xl font-bold text-white"
              />
              <p className="text-white/80 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};