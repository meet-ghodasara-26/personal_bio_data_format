import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
// import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import CloseIcon from '@mui/icons-material/Close';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import galleryData from '../../data/gallery.json';

const placeholders = [
  'linear-gradient(135deg, #1A5C5A 0%, #2A8C89 100%)',
  'linear-gradient(135deg, #E8831A 0%, #C96D0E 100%)',
  'linear-gradient(135deg, #2A8C89 0%, #E8831A 80%)',
  'linear-gradient(135deg, #C96D0E 0%, #1A5C5A 100%)',
  'linear-gradient(135deg, #D4B896 0%, #1A5C5A 100%)',
  'linear-gradient(135deg, #1A5C5A 0%, #E8831A 60%, #2A8C89 100%)',
];

const minHeights = [220, 160, 200, 180, 240, 170];

const GallerySection = () => {
  const { t } = useTranslation();
  const [idx, setIdx] = useState(null);
  const imgs = galleryData.images;

  return (
    <section id="gallery" className="section-pad wedge-top" style={{ background: '#EAF4F3' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('section_gallery')} title={t('section_gallery')} subtitle={t('subtitle_gallery')} />

        <div className="columns-2 md:columns-3 gap-4">
          {imgs.map((img, i) => (
            <motion.div key={img.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="gallery-item group"
              style={{ minHeight: minHeights[i % minHeights.length], background: placeholders[i % placeholders.length] }}
              onClick={() => setIdx(i)}
            >
              <img src={img.src} alt={img.alt}
                className="w-full h-full object-cover block"
                style={{ minHeight: 'inherit' }}
                onError={e => { e.target.style.opacity = 0; }} />
              <div className="gallery-overlay">
                <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(232,131,26,0.9)' }}>
                  {img.caption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {idx !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(26,28,26,0.92)' }}
            onClick={() => setIdx(null)}>
            <motion.div initial={{ scale: 0.88 }} animate={{ scale: 1 }} exit={{ scale: 0.88 }}
              className="relative max-w-3xl w-full mx-4" onClick={e => e.stopPropagation()}>
              <button onClick={() => setIdx(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-xl flex items-center justify-center border-0 cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.12)', color: 'white' }}>
                <CloseIcon />
              </button>
              <button onClick={() => setIdx(i => (i - 1 + imgs.length) % imgs.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center border-0 cursor-pointer z-10"
                style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
                <NavigateBeforeIcon />
              </button>
              <button onClick={() => setIdx(i => (i + 1) % imgs.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center border-0 cursor-pointer z-10"
                style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
                <NavigateNextIcon />
              </button>
              <div className="rounded-2xl overflow-hidden"
                style={{ background: placeholders[idx % placeholders.length], minHeight: 280 }}>
                <img src={imgs[idx].src} alt={imgs[idx].alt}
                  className="w-full object-contain max-h-[70vh]"
                  onError={e => { e.target.style.opacity = 0; }} />
              </div>
              <p className="text-center text-sm font-semibold mt-3" style={{ color: '#E8831A' }}>
                {imgs[idx].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
