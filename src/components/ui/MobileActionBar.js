import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import DownloadIcon from '@mui/icons-material/Download';
import ShareIcon from '@mui/icons-material/Share';
import PhoneIcon from '@mui/icons-material/Phone';
import { usePdfGenerator } from '../../hooks/usePdfGenerator';
import { useLanguage } from '../../hooks/useLanguage';
import { nativeShare } from '../../utils/shareUtils';
import { scrollToSection } from '../../utils/helpers';
import PdfSnackbar from './PdfSnackbar';

const MobileActionBar = () => {
  const { t } = useTranslation();
  const { currentLang } = useLanguage();
  const { isGenerating, snackbar, downloadPDF, closeSnackbar } = usePdfGenerator();

  const handleShare = async () => {
    const ok = await nativeShare({ title: 'Arjun Patel – Marriage Biodata', text: 'View complete biodata', url: window.location.href });
    if (!ok) scrollToSection('share-section');
  };

  return (
    <>
      <div id="mobile-fab" className="mobile-action-bar md:hidden no-print">
        <motion.button whileTap={{ scale: 0.95 }}
          onClick={() => downloadPDF(currentLang)} disabled={isGenerating}
          className="flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border-0 cursor-pointer text-white"
          style={{ background: isGenerating ? '#C96D0E' : 'linear-gradient(135deg, #E8831A, #C96D0E)' }}>
          <DownloadIcon style={{ fontSize: 15 }} />
          {isGenerating ? '...' : t('hero_download_pdf')}
        </motion.button>

        <motion.button whileTap={{ scale: 0.95 }}
          onClick={handleShare}
          className="flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border-0 cursor-pointer"
          style={{ background: 'rgba(26,92,90,0.1)', color: '#1A5C5A' }}>
          <ShareIcon style={{ fontSize: 15 }} />
          {t('hero_share')}
        </motion.button>

        <motion.button whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection('contact')}
          className="flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border-0 cursor-pointer text-white"
          style={{ background: 'linear-gradient(135deg, #1A5C5A, #2A8C89)' }}>
          <PhoneIcon style={{ fontSize: 15 }} />
          {t('hero_contact_family')}
        </motion.button>
      </div>
      <PdfSnackbar snackbar={snackbar} onClose={closeSnackbar} />
    </>
  );
};

export default MobileActionBar;
