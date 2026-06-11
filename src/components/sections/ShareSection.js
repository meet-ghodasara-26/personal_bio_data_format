import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import IosShareIcon from '@mui/icons-material/IosShare';
import SectionHeader from '../common/SectionHeader';
import { copyToClipboard, nativeShare, shareOnWhatsApp } from '../../utils/shareUtils';

const ShareSection = () => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const url = window.location.href;

  const handleCopy = async () => {
    await copyToClipboard(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="share-section" className="section-pad wedge-bottom no-print" style={{ background: '#FBF8F2' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('section_share')} title={t('section_share')} subtitle={t('subtitle_share')} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* QR Code */}
          <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="rounded-3xl overflow-hidden"
            style={{ boxShadow: '0 8px 32px rgba(26,92,90,0.12)' }}>
            {/* Header */}
            <div className="px-6 py-5 flex items-center gap-3"
              style={{ background: 'linear-gradient(135deg, #1A5C5A, #2A8C89)' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.2)' }}>
                <span className="text-white text-sm font-bold">QR</span>
              </div>
              <p className="font-display font-bold text-white">{t('share_scan_qr')}</p>
            </div>
            <div className="bg-white px-8 py-8 flex flex-col items-center gap-5">
              <div className="qr-box">
                <QRCodeSVG value={url} size={150} fgColor="#1A5C5A" bgColor="white" level="H" />
              </div>
              <p className="text-xs text-center" style={{ color: '#6B5E56' }}>
                {t('share_profile_link')}
              </p>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4">

            <p className="section-eyebrow">{t('share_via')}</p>

            {/* URL box */}
            <div className="rounded-xl px-4 py-3 text-xs break-all font-mono"
              style={{ background: '#EAF4F3', color: '#1A5C5A', border: '1px solid rgba(26,92,90,0.15)' }}>
              {url}
            </div>

            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleCopy}
              className="btn-primary w-full justify-center"
              style={copied ? { background: '#1A5C5A' } : {}}>
              <ContentCopyIcon style={{ fontSize: 17 }} />
              {copied ? t('action_copied') : t('action_copy_link')}
            </motion.button>

            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => shareOnWhatsApp(`View Marriage Biodata of Arjun Patel: ${url}`)}
              className="w-full py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 border-0 cursor-pointer text-white"
              style={{ background: '#25D366', boxShadow: '0 4px 16px rgba(37,211,102,0.35)' }}>
              <WhatsAppIcon style={{ fontSize: 17 }} />
              {t('share_whatsapp')}
            </motion.button>

            {typeof navigator.share === 'function' && (
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => nativeShare({ title: 'Arjun Patel – Marriage Biodata', text: 'View complete biodata', url })}
                className="btn-outline-teal w-full justify-center">
                <IosShareIcon style={{ fontSize: 17 }} />
                {t('action_share')}
              </motion.button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ShareSection;
