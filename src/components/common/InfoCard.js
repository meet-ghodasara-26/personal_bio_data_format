import React from 'react';
import { motion } from 'framer-motion';

const InfoCard = ({ icon: Icon, label, value, delay = 0, variant = 'saffron' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45, delay }}
    className={`accent-card p-5 flex items-start gap-4 ${variant === 'teal' ? 'teal-bar' : ''}`}
  >
    {Icon && (
      <div
        className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center mt-0.5"
        style={{
          background: variant === 'teal' ? 'rgba(26,92,90,0.1)' : 'rgba(232,131,26,0.1)',
        }}
      >
        <Icon style={{ fontSize: 17, color: variant === 'teal' ? '#1A5C5A' : '#E8831A' }} />
      </div>
    )}
    <div className="min-w-0">
      <p className="field-label">{label}</p>
      <p className="field-value break-words">{value || '—'}</p>
    </div>
  </motion.div>
);

export default InfoCard;
