'use client';

import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export const GlassCard = ({
  children,
  className = '',
  hover = true,
  glow = false,
}: GlassCardProps) => {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md ${
        glow ? 'shadow-glow' : 'shadow-lg'
      } ${className}`}
      whileHover={
        hover
          ? { y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }
          : undefined
      }
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      {children}
    </motion.div>
  );
};
