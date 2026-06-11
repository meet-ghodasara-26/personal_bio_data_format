import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeader from '../common/SectionHeader';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const ContactSection = () => {
  const { t } = useTranslation();
  const { biodata } = useLanguage();
  const c = biodata.contact;

  const actions = [
    {
      icon: PhoneIcon,
      label: t('field_mobile'),
      value: c.mobile,
      onClick: () => window.open(`tel:${c.mobile.replace(/\s/g, '')}`),
      btn: t('action_call'),
      color: '#E8831A',
      gradient: 'linear-gradient(135deg, #E8831A, #C96D0E)',
    },
    {
      icon: WhatsAppIcon,
      label: t('field_whatsapp'),
      value: c.whatsapp,
      onClick: () => window.open(`https://wa.me/${c.whatsapp.replace(/[^0-9]/g, '')}`),
      btn: t('action_whatsapp'),
      color: '#25D366',
      gradient: 'linear-gradient(135deg, #25D366, #128C7E)',
    },
    {
      icon: EmailIcon,
      label: t('field_email'),
      value: c.email,
      onClick: () => window.open(`mailto:${c.email}`),
      btn: t('action_email'),
      color: '#1A5C5A',
      gradient: 'linear-gradient(135deg, #1A5C5A, #2A8C89)',
    },
  ];

  return (
    <section id="contact" className="section-pad wedge-bottom" style={{ background: '#FBF8F2' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('section_contact')} title={t('section_contact')} subtitle={t('subtitle_contact')} />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
          {actions.map((a, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
            >
              {/* Color top strip */}
              <div className="px-6 pt-5 pb-4 text-center" style={{ background: a.gradient }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <a.icon style={{ color: 'white', fontSize: 24 }} />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {a.label}
                </p>
                <p className="font-semibold text-sm text-white mt-0.5">{a.value}</p>
              </div>
              {/* Button */}
              <div className="bg-white px-6 py-4">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={a.onClick}
                  className="w-full py-2.5 rounded-xl text-sm font-bold border-0 cursor-pointer"
                  style={{ background: `${a.color}15`, color: a.color }}>
                  {a.btn}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: PersonIcon,   label: t('field_familyContact'), value: c.familyContactPerson, variant: 'teal' },
            { icon: LocationOnIcon, label: t('field_address'),     value: c.address,              variant: 'saffron' },
          ].map((f, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.45, delay: 0.35 + i * 0.1 }}
              className={`accent-card p-5 flex items-start gap-4 ${f.variant === 'teal' ? 'teal-bar' : ''}`}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: f.variant === 'teal' ? 'rgba(26,92,90,0.1)' : 'rgba(232,131,26,0.1)' }}>
                <f.icon style={{ fontSize: 17, color: f.variant === 'teal' ? '#1A5C5A' : '#E8831A' }} />
              </div>
              <div>
                <p className="field-label">{f.label}</p>
                <p className="field-value">{f.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
