'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Award, Heart, Users, ArrowRight } from 'lucide-react';

const scholarships = [
  {
    icon: Award,
    title: 'Merit Scholarship',
    description: 'Based on academic performance in previous exams. Up to 50% fee concession for top scorers.',
    discount: 'Up to 50%',
    color: 'from-primary to-blue-700',
  },
  {
    icon: Heart,
    title: 'Need Based Scholarship',
    description: 'For students from financially challenged backgrounds. Complete support for deserving candidates.',
    discount: 'Up to 100%',
    color: 'from-secondary to-emerald-700',
  },
  {
    icon: Users,
    title: 'Sibling Discount',
    description: 'Special discount for siblings enrolling together. Multiple sibling bonus available.',
    discount: '20% Off',
    color: 'from-accent to-orange-700',
  },
];

export default function ScholarshipPage() {
  return (
    <>
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Scholarship Programs" subtitle="Financial Support" />
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            We believe every deserving student deserves access to quality education. Explore our scholarship programs.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {scholarships.map((sch, i) => (
              <motion.div
                key={sch.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg border border-border hover:shadow-xl transition-all"
              >
                <div className={`bg-gradient-to-r ${sch.color} p-8 text-white text-center`}>
                  <sch.icon size={48} className="mx-auto mb-4" />
                  <span className="text-3xl font-bold block">{sch.discount}</span>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-text mb-3">{sch.title}</h3>
                  <p className="text-text-secondary text-sm mb-6">{sch.description}</p>
                  <Button href="/admission" variant="primary" size="md" icon={<ArrowRight size={16} />}>
                    Apply Now
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-purple-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Start Your Journey Towards Success Today
          </h2>
          <p className="text-white/80 mb-8">
            Take the first step towards a brighter future with Leaders Inn Coaching Center.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button href="/admission" variant="accent" size="lg" icon={<ArrowRight size={18} />}>
              Enroll Now
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="!border-white !text-white hover:!bg-white hover:!text-primary">
              Call Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}