'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/lib/constants';
import { ArrowRight } from 'lucide-react';

export const FacilitiesPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="py-20 lg:py-28 bg-background" id="facilities">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Our Facilities" subtitle="Campus Features" />

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-12">
          {siteConfig.facilities.slice(0, 8).map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="p-5 bg-white rounded-xl border border-border hover:border-primary/30 shadow-sm hover:shadow-lg transition-all text-center group"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <span className="text-xl">✨</span>
              </div>
              <h3 className="font-semibold text-text text-sm group-hover:text-primary transition-colors">{f.title}</h3>
              <p className="text-xs text-text-muted mt-1">{f.description.substring(0, 60)}...</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12"><br/>
          <Button href="/facilities" className='w-48 whitespace-nowrap'variant="primary" size="lg" icon={<ArrowRight size={18} />}>
            View All Facilities
          </Button>
        </div>
      </div>
    </section>
  );
};