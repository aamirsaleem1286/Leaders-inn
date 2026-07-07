'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { siteConfig } from '@/lib/constants';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';

export const CoursesPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="py-20 lg:py-28 bg-background-secondary" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Our Programs" subtitle="Explore Our Courses" />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {siteConfig.courses.slice(0, 6).map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-border hover:border-primary/20"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold">
                    {course.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white text-sm">
                  <Clock size={14} />
                  <span>{course.duration}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors mb-2">
                  {course.title}
                </h3>
                <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {course.features.slice(0, 3).map((f) => (
                    <span
                      key={f}
                      className="px-2 py-1 rounded-lg bg-primary/5 text-primary text-xs font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <Button
                  href="/courses"
                  variant="ghost"
                  size="sm"
                  icon={<ArrowRight size={16} />}
                  className="w-full justify-center group-hover:bg-primary group-hover:text-white"
                >
                  View Details
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center  mt-12">
          <br/>
          <Button href="/courses" className='w-40 whitespace-nowrap' variant="primary" size="lg">
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};