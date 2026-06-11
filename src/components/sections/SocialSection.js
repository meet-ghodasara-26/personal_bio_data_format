import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaLinkedin, FaInstagram, FaGlobe } from 'react-icons/fa';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeader from '../common/SectionHeader';
import { copyToClipboard } from '../../utils/shareUtils';

const socials = [
  { key: 'linkedin',  Icon: FaLinkedin,  label: 'LinkedIn',  color: '#0077B5', bg: 'rgba(0,119,181,0.1)' },
  { key: 'instagram', Icon: FaInstagram, label: 'Instagram', color: '#E1306C', bg: 'rgba(225,48,108,0.1)' },
  { key: 'website',   Icon: FaGlobe,     label: 'Website',   color: '#1A5C5A', bg: 'rgba(26,92,90,0.1)'   },
];

const SocialSection = () => {
  const { t } = useTranslation();
  const { biodata } = useLanguage();
  const s = biodata.social;
  const [copied, setCopied] = useState(null);

  const handleCopy = async (key, url) => {
    await copyToClipboard(url);
    setCopied(key);
    setTimeout(() => setCopied(null), 2200);
  };

  return (
    <section id="social" className="section-pad wedge-top" style={{ background: '#EAF4F3' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('section_social')} title={t('section_social')} subtitle={t('subtitle_social')} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {socials.map(({ key, Icon, label, color, bg }, i) => {
            const url = s[key];
            if (!url) return null;
            return (
              <motion.div key={key}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 flex flex-col items-center gap-4 text-center"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: bg }}>
                  <Icon size={30} color={color} />
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{label}</p>
                  <p className="text-xs mt-0.5 opacity-50 truncate max-w-full" style={{ color: '#3D3530' }}>
                    {url.replace('https://', '')}
                  </p>
                </div>
                <div className="flex gap-2 w-full">
                  <motion.a href={url} target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 no-underline"
                    style={{ background: color, color: 'white' }}>
                    <OpenInNewIcon style={{ fontSize: 13 }} />
                    {t('action_view')}
                  </motion.a>
                  <motion.button whileHover={{ scale: 1.05 }}
                    onClick={() => handleCopy(key, url)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 border-0 cursor-pointer"
                    style={{ background: copied === key ? '#1A5C5A' : '#EAF4F3', color: copied === key ? 'white' : '#1A5C5A' }}>
                    <ContentCopyIcon style={{ fontSize: 13 }} />
                    {copied === key ? '✓' : t('action_copy_link')}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SocialSection;
