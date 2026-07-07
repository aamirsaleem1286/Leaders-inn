'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/constants';
import { Mail, BookOpen } from 'lucide-react';

export default function FacultyPage() {
  return (
    <> <br/><br/> <br/><br/>
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Our Faculty" subtitle="Expert Educators" />
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            Meet our team of highly qualified and experienced educators dedicated to your success.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteConfig.faculty.map((teacher, i) => (
              <motion.div
                key={teacher.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-border hover:border-primary/20 hover:shadow-xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2 py-1 rounded-lg bg-primary/90 text-white text-xs font-medium">
                      {teacher.subject}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors">{teacher.name}</h3>
                  <p className="text-sm text-text-muted mt-1">{teacher.qualification}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-primary font-medium">
                    <BookOpen size={14} />
                    <span>{teacher.experience} experience</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}