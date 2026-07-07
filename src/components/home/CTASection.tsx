'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Phone, BookOpen, Award } from 'lucide-react';

export const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <></>
    // <section className="py-20 lg:py-28 relative overflow-hidden" id="cta">
    //   <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-purple-800" />
    //   <div className="absolute inset-0 opacity-10">
    //     <div className="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full" />
    //     <div className="absolute bottom-10 right-10 w-32 h-32 border-2 border-white rounded-lg rotate-45" />
    //   </div>

    //   <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    //     <motion.div
    //       initial={{ opacity: 0, y: 40 }}
    //       animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
    //       transition={{ duration: 0.6 }}
    //     >
    //       <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading mb-6">
    //         ss <br /> Success Today
    //       </h2>
    //       <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
    //         Join Leaders Inn Coaching Center and unlock your true potential.
    //         Book a free demo class or call us now to learn more about our programs.
    //       </p>

    //       <div className="flex flex-col sm:flex-row gap-4 justify-center">
    //         <Button
    //           href="/admission"
    //           variant="accent"
    //           size="lg"
    //           icon={<ArrowRight size={18} />}
    //         >
    //           Enroll Now
    //         </Button>
    //         <Button
    //           href="tel:+923422506224"
    //           variant="outline"
    //           size="lg"
    //           icon={<Phone size={18} />}
    //           className="!border-white !text-white hover:!bg-white hover:!text-primary"
    //         >
    //           Call Now
    //         </Button>
    //       </div>

    //       <div className="flex justify-center gap-8 mt-12 text-white/80 text-sm">
    //         <div className="flex items-center gap-2">
    //           <BookOpen size={18} />
    //           <span>Free Demo Classes</span>
    //         </div>
    //         <div className="flex items-center gap-2">
    //           <Award size={18} />
    //           <span>Merit Scholarships</span>
    //         </div>
    //         <div className="flex items-center gap-2">
    //           <Phone size={18} />
    //           <span>24/7 Support</span>
    //         </div>
    //       </div>
    //     </motion.div>
    //   </div>
    // </section>
  );
};