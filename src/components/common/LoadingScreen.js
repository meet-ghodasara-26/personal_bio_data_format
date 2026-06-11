import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => (
  <div className="loading-screen">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-5"
    >
      <div className="relative">
        <div className="hex-spinner" />
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ clipPath: 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)' }}
        >
        </motion.div>
      </div>
      <div className="text-center">
        <p className="font-display text-xl font-semibold" style={{ color: '#1A5C5A' }}>
          Arjun Patel
        </p>
        <p className="text-xs font-semibold uppercase tracking-widest mt-1" style={{ color: '#E8831A' }}>
          Marriage Biodata
        </p>
      </div>
    </motion.div>
  </div>
);

export default LoadingScreen;
