'use client';

import { motion } from 'framer-motion';
import { SectionWrapper } from './SectionWrapper';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}

export const SectionHeading = ({
  title,
  subtitle,
  light = false,
  className = '',
}: SectionHeadingProps) => {
  return (
    <SectionWrapper className={`text-center mb-12 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/10 text-primary mb-4">
          {subtitle}
        </span>
        <h2
          className={`text-3xl md:text-4xl lg:text-5xl font-bold font-heading ${
            light ? 'text-white' : 'text-text'
          }`}
        >
          {title}
        </h2>
        <div className="mt-4 w-24 h-1 bg-primary rounded-full mx-auto" />
      </motion.div>
    </SectionWrapper>
  );
};
