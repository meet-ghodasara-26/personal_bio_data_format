import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="no-print py-8 text-center"
      style={{ background: '#1A5C5A', color: 'rgba(251,248,242,0.7)' }}>
      <p className="font-display text-lg font-semibold mb-1" style={{ color: '#FBF8F2' }}>
        Arjun Patel
      </p>
      <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#E8831A' }}>
        Marriage Biodata
      </p>
      <div style={{ width: 32, height: 2, background: '#E8831A', margin: '0 auto 12px', borderRadius: 4 }} />
      <p className="text-xs" style={{ color: 'rgba(251,248,242,0.5)' }}>
        {t('footer_made_with')} ♥ {t('footer_for')} {t('footer_family')} · © {new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;
