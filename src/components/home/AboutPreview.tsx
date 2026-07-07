'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Button } from '@/components/ui/Button';
import { Award, Target, Lightbulb, Heart } from 'lucide-react';

const features = [
  { icon: Award, title: 'Excellence', text: 'Committed to academic excellence with proven results' },
  { icon: Target, title: 'Goal-Oriented', text: 'Focused approach to help students achieve their targets' },
  { icon: Lightbulb, title: 'Innovation', text: 'Modern teaching methods and smart classroom technology' },
  { icon: Heart, title: 'Dedication', text: 'Passionate educators dedicated to student success' },
];

export const AboutPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  return (
    <SectionWrapper className="py-20 lg:py-28 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 text-center items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.6 }}
          >
         
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-text mb-6 leading-tight">
              Shaping Bright Futures Since{' '}
              <span className="text-primary">2010</span>
            </h2>
            <p className="text-text-secondary text-lg mb-6">
              Leaders Inn Coaching Center is one of the most trusted educational institutions
              dedicated to providing quality education to students across all levels.Our Every student
              reaches their full potential.
            </p>
            <p className="text-text-secondary mb-8">
              We believe in holistic development that combines academic rigor with character
              building, preparing students not just for exams but for life.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text text-sm">{item.title}</h4>
                    <p className="text-xs text-text-muted">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* <Button href="/about" variant="primary" size="md">
              Learn More About Us
            </Button> */}
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&q=80"
                  alt="Students in classroom at Leaders Inn"
                  className="w-full h-80 lg:h-96 object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">15+</p>
                    <p className="text-sm text-text-muted">Years of Excellence</p>
                  </div>
                </div>
              </motion.div>

              {/* Background decoration */}
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};