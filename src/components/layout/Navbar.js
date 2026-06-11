import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import { scrollToSection } from '../../utils/helpers';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const navLinks = [
  { key: 'nav_home',      id: 'hero' },
  { key: 'nav_personal',  id: 'personal' },
  { key: 'nav_education', id: 'education' },
  { key: 'nav_career',    id: 'career' },
  { key: 'nav_family',    id: 'family' },
  { key: 'nav_lifestyle', id: 'lifestyle' },
  { key: 'nav_gallery',   id: 'gallery' },
  { key: 'nav_contact',   id: 'contact' },
];

const Navbar = () => {
  const { t } = useTranslation();
  const { currentLang, switchLanguage } = useLanguage();
  const [scrolled, setScrolled]   = useState(false);
  const [activeId, setActiveId]   = useState('hero');
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const secs = navLinks.map(l => document.getElementById(l.id)).filter(Boolean);
      let cur = 'hero';
      secs.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
      setActiveId(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => { scrollToSection(id); setMenuOpen(false); };

  return (
    <>
      <nav id="navbar" className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

          {/* Logo */}
          <button onClick={() => go('hero')}
            className="flex items-center gap-2.5 bg-transparent border-0 cursor-pointer"
            aria-label="Go to top">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg"
              style={{ background: 'linear-gradient(135deg, #1A5C5A, #E8831A)' }}>
              <span className="font-display font-bold text-white text-sm">A</span>
            </div>
            <span className="font-display font-semibold text-base hidden sm:block" style={{ color: '#1C1C1C' }}>
              Arjun Patel
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map(link => (
              <button key={link.id} onClick={() => go(link.id)}
                className="relative px-3.5 py-1.5 text-sm font-medium rounded-full bg-transparent border-0 cursor-pointer transition-colors duration-200"
                style={{ color: activeId === link.id ? '#E8831A' : '#3D3530' }}>
                {t(link.key)}
                {activeId === link.id && (
                  <motion.span layoutId="pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'rgba(232,131,26,0.1)' }} />
                )}
              </button>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Lang switcher */}
            <div className="flex items-center rounded-full overflow-hidden"
              style={{ border: '1.5px solid rgba(26,92,90,0.25)', background: 'rgba(234,244,243,0.6)' }}>
              {['en', 'gu'].map(lang => (
                <button key={lang} onClick={() => switchLanguage(lang)}
                  className="px-3 py-1 text-xs font-bold border-0 cursor-pointer transition-all duration-200"
                  style={{
                    background: currentLang === lang ? '#1A5C5A' : 'transparent',
                    color: currentLang === lang ? 'white' : '#1A5C5A',
                  }}>
                  {lang === 'en' ? 'EN' : 'ગુ'}
                </button>
              ))}
            </div>

            {/* Hamburger */}
            <button onClick={() => setMenuOpen(v => !v)}
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center border-0 cursor-pointer"
              style={{ background: 'rgba(26,92,90,0.08)', color: '#1A5C5A' }}>
              {menuOpen ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="fixed top-16 left-0 right-0 z-40 lg:hidden px-4 pt-3 pb-4"
            style={{ background: 'rgba(251,248,242,0.98)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(212,184,150,0.25)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
            {navLinks.map((link, i) => (
              <motion.button key={link.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => go(link.id)}
                className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium border-0 bg-transparent cursor-pointer mb-0.5"
                style={{
                  color: activeId === link.id ? '#E8831A' : '#3D3530',
                  background: activeId === link.id ? 'rgba(232,131,26,0.08)' : 'transparent',
                }}>
                {t(link.key)}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
