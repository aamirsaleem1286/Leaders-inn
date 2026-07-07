'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/constants';
import { Star, Quote } from 'lucide-react';

export default function TestimonialsPage() {
  return (
    <> <br/><br/> <br/><br/>
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="What Our Students Say" subtitle="Testimonials" />
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            Hear from our students about their journey and success at Leaders Inn Coaching Center.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {siteConfig.testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-border hover:border-primary/20 hover:shadow-xl transition-all relative"
              >
                <Quote size={40} className="absolute top-6 right-6 text-primary/10" />
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={18} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-text-secondary mb-6 italic leading-relaxed">
                  &ldquo;{t.review}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-bold text-text">{t.name}</p>
                    <p className="text-sm text-primary font-medium">{t.course}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
            {[
              { value: '5000+', label: 'Happy Students' },
              { value: '100+', label: 'Top Rankers' },
              { value: '95%', label: 'Success Rate' },
              { value: '4.9', label: 'Average Rating' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl font-bold">{s.value}</div>
                <p className="text-white/80 mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}