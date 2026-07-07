'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/constants';
import {
  Award,
  Users,
  CalendarCheck,
  BarChart3,
  Compass,
  Wallet,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Award: <Award size={28} />,
  Users: <Users size={28} />,
  CalendarCheck: <CalendarCheck size={28} />,
  BarChart3: <BarChart3 size={28} />,
  Compass: <Compass size={28} />,
  Wallet: <Wallet size={28} />,
};

export const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="py-20 lg:py-28 bg-background" id="why-choose">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose Leaders Inn"
          subtitle="Our Strengths"
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {siteConfig.whyChooseUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl bg-white border border-border hover:border-primary/30 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {iconMap[item.icon] || <Award size={28} />}
              </div>
              <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
              <p className="text-text-secondary text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};