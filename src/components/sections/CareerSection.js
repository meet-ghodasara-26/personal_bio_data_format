import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeader from '../common/SectionHeader';
import WorkIcon from '@mui/icons-material/Work';
import BusinessIcon from '@mui/icons-material/Business';
import BadgeIcon from '@mui/icons-material/Badge';
import LocationCityIcon from '@mui/icons-material/LocationCity';

const CareerSection = () => {
  const { t } = useTranslation();
  const { biodata } = useLanguage();
  const c = biodata.career;

  const fields = [
    { icon: WorkIcon,         label: t('field_occupation'),   value: c.occupation,   color: '#E8831A' },
    { icon: BusinessIcon,     label: t('field_company'),      value: c.company,      color: '#1A5C5A' },
    { icon: BadgeIcon,        label: t('field_designation'),  value: c.designation,  color: '#E8831A' },
    { icon: LocationCityIcon, label: t('field_workLocation'), value: c.workLocation, color: '#1A5C5A' },
  ];

  return (
    <section id="career" className="section-pad wedge-bottom" style={{ background: '#FBF8F2' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('section_career')} title={t('section_career')} subtitle={t('subtitle_career')} />

        {/* Wide feature card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto rounded-3xl overflow-hidden"
          style={{ boxShadow: '0 8px 40px rgba(26,92,90,0.12)' }}
        >
          {/* Header strip */}
          <div className="px-8 py-6 flex items-center gap-5"
            style={{ background: 'linear-gradient(135deg, #1A5C5A 0%, #2A8C89 100%)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.15)' }}>
              <BusinessIcon style={{ color: 'white', fontSize: 28 }} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.6)' }}>
                {t('field_company')}
              </p>
              <h3 className="font-display text-2xl font-bold text-white">{c.company}</h3>
            </div>
          </div>

          {/* Fields grid */}
          <div className="bg-white px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[fields[0], fields[2], fields[3]].map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${f.color}14` }}>
                  <f.icon style={{ fontSize: 17, color: f.color }} />
                </div>
                <div>
                  <p className="field-label">{f.label}</p>
                  <p className="field-value font-semibold">{f.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CareerSection;
