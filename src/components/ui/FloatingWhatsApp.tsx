'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export const FloatingWhatsApp = () => {
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    const tooltipTimer = setTimeout(() => setShowTooltip(false), 8000);
    return () => {
      clearTimeout(timer);
      clearTimeout(tooltipTimer);
    };
  }, []);

  const whatsappUrl = 'https://wa.me/+923422506224?text=Hi!%20I%27m%20interested%20in%20Leaders%20Inn%20Coaching%20Center';

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="bg-white text-text px-4 py-2 rounded-xl shadow-lg border border-border text-sm font-medium relative"
              >
                Chat with us on WhatsApp
                <div className="absolute -bottom-1 right-6 w-2 h-2 bg-white border-r border-b border-border transform rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-25" />
            <div className="relative w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-shadow">
              <MessageCircle size={28} className="text-white" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
                1
              </span>
              <span className="absolute -bottom-1 -left-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
            </div>
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  );
};
