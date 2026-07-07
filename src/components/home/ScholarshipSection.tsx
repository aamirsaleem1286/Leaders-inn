'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Award, Heart, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const scholarships = [
  {
    icon: Award,
    title: 'Merit Scholarship',
    description: 'Based on academic performance in previous exams. Up to 50% fee concession for top scorers.',
    discount: 'Up to 50%',
    color: 'from-primary to-blue-700',
  },
  {
    icon: Heart,
    title: 'Need Based Scholarship',
    description: 'For students from financially challenged backgrounds. Complete support for deserving candidates.',
    discount: 'Up to 100%',
    color: 'from-secondary to-emerald-700',
  },
  {
    icon: Users,
    title: 'Sibling Discount',
    description: 'Special discount for siblings enrolling together. Multiple sibling bonus available.',
    discount: '20% Off',
    color: 'from-accent to-orange-700',
  },
];

export const ScholarshipSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="py-20 lg:py-28 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Scholarship Programs" subtitle="Financial Support" />

        <div ref={ref} className="grid md:grid-cols-3 gap-6 mt-12">
          {scholarships.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg border border-border hover:shadow-xl transition-all"
            >
              <div className={`bg-gradient-to-r ${s.color} p-6 text-white`}>
                <s.icon size={40} className="mb-3" />
                <span className="text-2xl font-bold">{s.discount}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-text mb-2">{s.title}</h3>
                <p className="text-text-secondary text-sm mb-4">{s.description}</p>
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                >
                  Apply Now <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};