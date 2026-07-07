'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Calendar, ArrowRight } from 'lucide-react';

const news = [
  {
    title: 'New Admissions Open for 2025-26',
    date: 'July 15, 2025',
    category: 'Admission',
    description: 'Registration for all programs is now open. Early bird discounts available.',
  },
  {
    title: 'Exam Schedule Announced',
    date: 'July 20, 2025',
    category: 'Exam',
    description: 'Mid-term examination schedule for all classes has been published.',
  },
  {
    title: 'Scholarship Program 2025',
    date: 'August 1, 2025',
    category: 'Scholarship',
    description: 'Apply now for merit-based and need-based scholarships. Limited seats available.',
  },
];

export const LatestNews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="py-20 lg:py-28 bg-background" id="news">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Latest News" subtitle="What's New" />

        <div ref={ref} className="grid md:grid-cols-3 gap-6 mt-12">
          {news.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-2xl p-6 border border-border hover:border-primary/20 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
                <Calendar size={14} />
                <span>{item.date}</span>
                <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-medium">
                  {item.category}
                </span>
              </div>
              <h3 className="font-bold text-text group-hover:text-primary transition-colors mb-2">
                {item.title}
              </h3>
              <p className="text-text-secondary text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};