'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { siteConfig } from '@/lib/constants';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export const FacultyPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="py-20 lg:py-28 bg-background" id="faculty">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Meet Our Faculty" subtitle="Expert Educators" />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {siteConfig.faculty.slice(0, 4).map((teacher, i) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-border hover:border-primary/20 transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="px-2 py-1 rounded-lg bg-primary/90 text-white text-xs font-medium">
                    {teacher.subject}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-text group-hover:text-primary transition-colors">{teacher.name}</h3>
                <p className="text-xs text-text-muted mt-1">{teacher.qualification}</p>
                <p className="text-xs text-primary mt-1 font-medium">{teacher.experience} experience</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12"> <br/>
          <Button href="/faculty" className='w-48 whitespace-nowrap' variant="primary" size="lg" icon={<ArrowRight size={18} />}>
            View All Faculty
          </Button>
        </div>
      </div>
    </section>
  );
};