'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/lib/constants';
import { Clock, ArrowRight, Filter } from 'lucide-react';

const categories = ['All', 'School', 'Intermediate', 'University', 'Professional'];

export default function CoursesPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? siteConfig.courses : siteConfig.courses.filter((c) => c.category === active);

  return (
    <> <br/><br/> <br/><br/>
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Our Programs" subtitle="Courses Offered" />
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            From school classes to professional certifications — comprehensive programs designed for your success.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b border-border sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === cat
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-background-secondary text-text-secondary hover:bg-primary/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-border hover:border-primary/20 hover:shadow-xl transition-all"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold">{course.category}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white text-sm">
                    <Clock size={14} />
                    <span>{course.duration}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors mb-2">{course.title}</h3>
                  <p className="text-text-secondary text-sm mb-4">{course.description}</p>
                  <ul className="space-y-2 mb-6">
                    {course.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button href="/admission" variant="primary" size="md" icon={<ArrowRight size={16} />} className="w-full justify-center">
                    Enroll Now
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}