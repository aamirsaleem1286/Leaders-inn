'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const roles = ['Quality Education', 'Future Leaders', 'Career Success', 'Excellence'];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(roles[roleIndex].substring(0, text.length + 1));
          if (text === roles[roleIndex]) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setText(roles[roleIndex].substring(0, text.length - 1));
          if (text === '') {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50"
      aria-label="Hero"
    >
      {/* Animated background mesh */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000" />
        <div className="absolute -bottom-20 left-40 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Content */}
          <div className="flex-1 text-center ">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-medium text-sm mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              #1 Coaching Center in Karachi
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
            >
              Building Future
              <br />
              Leaders Through
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500">
                {text}
                <span className="animate-pulse text-blue-600">|</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-gray-500 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Empowering students with world-class education, experienced faculty,
              and personalized attention for academic excellence.
            </motion.p>
            <br/>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-center"
            >
              <Link
                href="/admission"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-blue-600 text-white font-semibold text-lg shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300 w-32"              >
                Enroll Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600 hover:text-white transition-all w-32"
              >
                Contact Us
              </Link>
            </motion.div>

            {/* Mini Stats */}
            <br/>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex gap-8 mt-10 justify-center lg:justify-center "
            >
              {[
                { value: '5000+', label: 'Students' },
                { value: '25+', label: 'Teachers' },
                { value: '95%', label: 'Success' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex flex-1 justify-center items-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Main card */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-emerald-100/50 rounded-3xl backdrop-blur-sm border border-white/60" />

              {/* Floating card - Top Right */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 right-8 bg-white rounded-2xl p-4 shadow-lg"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-3xl">🎓</span>
                </div>
                <p className="text-xs font-medium text-gray-700 text-center">Top Results</p>
                <p className="text-lg font-bold text-blue-600 text-center">95%</p>
              </motion.div>

              {/* Floating card - Bottom Left */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-16 left-8 bg-white rounded-2xl p-4 shadow-lg"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-3xl">🏆</span>
                </div>
                <p className="text-xs font-medium text-gray-700 text-center">Experience</p>
                <p className="text-lg font-bold text-emerald-600 text-center">15+ Yrs</p>
              </motion.div>

              {/* Floating card - Left Middle */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/2 left-4 -translate-y-1/2 bg-white rounded-2xl p-4 shadow-lg"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-3xl">📚</span>
                </div>
                <p className="text-xs font-medium text-gray-700 text-center">Courses</p>
                <p className="text-lg font-bold text-amber-600 text-center">10+</p>
              </motion.div>

              {/* Central visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-56 h-56 bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl flex items-center justify-center shadow-2xl"
                >
                  <div className="text-center text-white px-4">
                    <span className="text-5xl mb-2 block">📚</span>
                    <p className="text-xl font-bold">Leaders Inn</p>
                    <p className="text-sm opacity-80">Excellence in Education</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};