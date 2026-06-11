import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaLinkedin, FaInstagram, FaGlobe } from 'react-icons/fa';
import DownloadIcon from '@mui/icons-material/Download';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import PhoneIcon from '@mui/icons-material/Phone';
import { usePdfGenerator } from '../../hooks/usePdfGenerator';
import { useLanguage } from '../../hooks/useLanguage';
import { nativeShare } from '../../utils/shareUtils';
import { scrollToSection } from '../../utils/helpers';
import PdfSnackbar from '../ui/PdfSnackbar';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const item    = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22,1,0.36,1] } } };

const HeroSection = () => {
  const { t } = useTranslation();
  const { biodata, currentLang } = useLanguage();
  const { isGenerating, snackbar, downloadPDF, closeSnackbar } = usePdfGenerator();
  const hero = biodata.hero;

  const handleShare = async () => {
    const ok = await nativeShare({ title: `${hero.fullName} – Marriage Biodata`, text: hero.tagline, url: window.location.href });
    if (!ok) scrollToSection('share-section');
  };

  return (
    <section id="hero" className="relative overflow-hidden" style={{ minHeight: '100svh' }}>

      {/* ── Desktop: true side-by-side split ── */}
      {/* Teal photo panel — left 44% */}
      <div className="hidden lg:block absolute top-0 left-0 bottom-0 w-[44%] hero-pattern-panel" />
      {/* Ivory text panel — right 56% */}
      <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[56%]" style={{ background: '#FBF8F2' }} />
      {/* Diagonal cut between the two panels */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(100deg, transparent 42%, #FBF8F2 42.5%)' }} />

      {/* ── Mobile / tablet: stacked — teal top banner, ivory content below ── */}
      <div className="lg:hidden absolute top-0 left-0 right-0 hero-pattern-panel" style={{ height: '38%' }} />
      <div className="lg:hidden absolute bottom-0 left-0 right-0" style={{ top: '34%', background: '#FBF8F2' }} />

      {/* ── Main content grid ── */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:py-0">
          <div className="flex flex-col lg:flex-row lg:items-center lg:min-h-screen">

            {/* ── LEFT — Photo column (teal bg on desktop, teal banner on mobile) ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex-shrink-0 lg:w-[44%] flex flex-col items-center justify-center gap-5 pb-8 pt-6 lg:py-0"
            >
              {/* Hexagon photo */}
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-3 hex-clip"
                  style={{ background: 'conic-gradient(from 0deg, #E8831A 0%, transparent 25%, #FBF8F2 50%, transparent 75%, #E8831A 100%)' }}
                />
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 hex-clip overflow-hidden"
                  style={{ outline: '4px solid rgba(255,255,255,0.5)' }}>
                  <img
                    src={hero.profilePhoto}
                    alt={hero.fullName}
                    className="w-full h-full object-cover"
                    onError={e => {
                      e.target.style.display = 'none';
                      e.target.parentNode.style.background = 'linear-gradient(135deg, #0F3836, #2A8C89)';
                      e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:68px;color:white;font-weight:700">${hero.fullName.charAt(0)}</div>`;
                    }}
                  />
                </div>
              </div>

              {/* Social icons — white on teal on desktop, dark on light on mobile */}
              <div className="flex items-center gap-3">
                {hero.social.linkedin && (
                  <motion.a href={hero.social.linkedin} target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ background: '#0077B5', color: 'white' }}>
                    <FaLinkedin size={17} />
                  </motion.a>
                )}
                {hero.social.instagram && (
                  <motion.a href={hero.social.instagram} target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ background: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', color: 'white' }}>
                    <FaInstagram size={17} />
                  </motion.a>
                )}
                {hero.social.website && (
                  <motion.a href={hero.social.website} target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ background: 'rgba(255,255,255,0.25)', color: 'white', border: '1px solid rgba(255,255,255,0.4)' }}>
                    <FaGlobe size={17} />
                  </motion.a>
                )}
              </div>

              {/* Occupation badge — always white text, works on teal */}
              <div className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
                style={{ background: 'rgba(255,255,255,0.18)', color: 'white', border: '1px solid rgba(255,255,255,0.35)', backdropFilter: 'blur(8px)' }}>
                {hero.occupation}
              </div>
            </motion.div>

            {/* ── RIGHT — Text column (always on ivory bg) ── */}
            <motion.div
              variants={stagger} initial="hidden" animate="visible"
              className="flex-1 lg:w-[56%] lg:pl-16 xl:pl-20 text-center lg:text-left pb-12 lg:py-0"
            >
              <motion.p variants={item} className="section-eyebrow text-center lg:text-left">
                ✦ Marriage Biodata ✦
              </motion.p>

              <motion.h1 variants={item}
                className="font-display font-black leading-tight mb-3"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', color: '#1C1C1C' }}>
                {hero.fullName}
              </motion.h1>

              <motion.div variants={item}
                className="flex items-center gap-2 justify-center lg:justify-start mb-5">
                <div className="w-2 h-2 rounded-full" style={{ background: '#E8831A' }} />
                <span className="text-sm font-semibold" style={{ color: '#6B5E56' }}>{hero.city}</span>
              </motion.div>

              <motion.p variants={item}
                className="font-display text-lg md:text-xl italic mb-5 max-w-lg mx-auto lg:mx-0 leading-relaxed"
                style={{ color: '#1A5C5A' }}>
                "{hero.tagline}"
              </motion.p>

              <motion.p variants={item}
                className="text-sm leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
                style={{ color: '#6B5E56' }}>
                {hero.shortIntro}
              </motion.p>

              {/* Action buttons */}
              <motion.div variants={item} className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  onClick={() => downloadPDF(currentLang)} disabled={isGenerating}
                  className="btn-primary">
                  <DownloadIcon style={{ fontSize: 17 }} />
                  {isGenerating ? t('action_generating_pdf') : t('hero_download_pdf')}
                </motion.button>

                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  onClick={() => window.print()} className="btn-outline-teal">
                  <PrintIcon style={{ fontSize: 17 }} />
                  {t('hero_print')}
                </motion.button>

                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  onClick={handleShare} className="btn-ghost">
                  <ShareIcon style={{ fontSize: 17 }} />
                  {t('hero_share')}
                </motion.button>

                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection('contact')}
                  className="btn-primary"
                  style={{ background: '#1A5C5A', boxShadow: '0 4px 16px rgba(26,92,90,0.35)' }}>
                  <PhoneIcon style={{ fontSize: 17 }} />
                  {t('hero_contact_family')}
                </motion.button>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 no-print flex flex-col items-center">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.4, repeat: Infinity }}
          className="w-0.5 h-8 rounded-full"
          style={{ background: 'linear-gradient(180deg, #E8831A, transparent)' }} />
      </motion.div>

      <PdfSnackbar snackbar={snackbar} onClose={closeSnackbar} />
    </section>
  );
};

export default HeroSection;
