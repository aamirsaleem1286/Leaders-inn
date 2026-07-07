'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/constants';
import { Monitor, Wind, GraduationCap, FileCheck, ClipboardCheck, BookOpen, Library, ShieldCheck, Users, Compass, Wifi, HelpCircle, Users2 } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Monitor: <Monitor size={28} />,
  Wind: <Wind size={28} />,
  GraduationCap: <GraduationCap size={28} />,
  FileCheck: <FileCheck size={28} />,
  ClipboardCheck: <ClipboardCheck size={28} />,
  BookOpen: <BookOpen size={28} />,
  Library: <Library size={28} />,
  ShieldCheck: <ShieldCheck size={28} />,
  Users: <Users size={28} />,
  Compass: <Compass size={28} />,
  Wifi: <Wifi size={28} />,
  HelpCircle: <HelpCircle size={28} />,
  Users2: <Users2 size={28} />,
};

export default function FacilitiesPage() {
  return (
    <> <br/><br/> <br/><br/>
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Our Facilities" subtitle="Campus Features" />
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            Modern infrastructure and comprehensive facilities for an optimal learning experience.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.facilities.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group bg-white rounded-2xl p-6 shadow-lg border border-border hover:border-primary/20 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                  {iconMap[f.icon] || <Monitor size={28} />}
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{f.title}</h3>
                <p className="text-text-secondary text-sm">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}