import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ eyebrow, title, subtitle, align = 'center' }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.65 }}
    className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}
  >
    {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
    <h2 className="section-title text-3xl md:text-4xl lg:text-5xl">{title}</h2>
    {subtitle && (
      <p className={`section-subtitle ${align === 'center' ? 'max-w-xl mx-auto' : 'max-w-xl'}`}>
        {subtitle}
      </p>
    )}
    {/* Teal underline accent */}
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
      style={{
        height: 3,
        width: 48,
        background: 'linear-gradient(90deg, #E8831A, #1A5C5A)',
        borderRadius: 4,
        marginTop: 14,
        transformOrigin: align === 'center' ? 'center' : 'left',
        marginLeft: align === 'center' ? 'auto' : 0,
        marginRight: align === 'center' ? 'auto' : 0,
      }}
    />
  </motion.div>
);

export default SectionHeader;
