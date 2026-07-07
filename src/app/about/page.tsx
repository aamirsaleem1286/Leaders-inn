'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/constants';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Users, Award, GraduationCap, BookOpen } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { icon: Users, value: 5000, suffix: '+', label: 'Students Enrolled' },
    { icon: Award, value: 100, suffix: '+', label: 'Top Position Holders' },
    { icon: GraduationCap, value: 25, suffix: '+', label: 'Experienced Teachers' },
    { icon: BookOpen, value: 95, suffix: '%', label: 'Success Rate' },
  ];

  return (
    <>
    <br/><br/> <br/><br/>
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/10 text-primary mb-4">
                About Us
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-text mb-6 leading-tight">
                Building Future Leaders Through{' '}
                <span className="text-primary">Quality Education</span>
              </h1>
              <p className="text-text-secondary text-lg mb-6">
                Leaders Inn Coaching Center has been a beacon of educational excellence since 2010.
                We are committed to providing quality education that transforms lives and shapes futures.
              </p>
              <p className="text-text-secondary mb-6">
                Our philosophy is simple: every student deserves personalized attention, expert guidance,
                and an environment that nurtures both academic and personal growth.
              </p>
              <p className="text-text-secondary">
                With 15+ years of experience, 5000+ successful alumni, and a 95% success rate,
                we continue to set the standard for coaching excellence.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80"
                  alt="Leaders Inn Campus"
                  className="w-full rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                  <div className="text-3xl font-bold text-primary">15+</div>
                  <div className="text-text-secondary text-sm">Years of Excellence</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl p-8 shadow-lg border border-border">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h2 className="text-2xl font-bold text-text mb-4">Our Mission</h2>
              <p className="text-text-secondary leading-relaxed">
                To provide world-class coaching and guidance that empowers students to achieve their
                academic goals and build successful careers. We are dedicated to creating an inclusive
                learning environment where every student can thrive.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-8 shadow-lg border border-border">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                <span className="text-3xl">🌟</span>
              </div>
              <h2 className="text-2xl font-bold text-text mb-4">Our Vision</h2>
              <p className="text-text-secondary leading-relaxed">
                To become the leading educational institution recognized for academic excellence,
                innovation in teaching, and unwavering commitment to student success. We envision
                a future where every Leaders Inn student becomes a leader in their chosen field.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-purple-800" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-32 h-32 border-2 border-white rounded-lg rotate-45" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-heading mb-4">Our Achievements</h2>
            <div className="w-24 h-1 bg-white rounded-full mx-auto" />
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <s.icon size={32} className="text-white" />
                </div>
                <AnimatedCounter end={s.value} suffix={s.suffix} className="text-3xl md:text-4xl font-bold text-white" />
                <p className="text-white/80 text-sm mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Why Choose Leaders Inn" subtitle="Our Strengths" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {siteConfig.whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white rounded-2xl shadow-lg border border-border hover:shadow-xl hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}