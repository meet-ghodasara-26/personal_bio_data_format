import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeader from '../common/SectionHeader';
import PeopleIcon from '@mui/icons-material/People';
import WomanIcon from '@mui/icons-material/Woman';
import HomeIcon from '@mui/icons-material/Home';
import FavoriteIcon from '@mui/icons-material/Favorite';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const FCard = ({ title, icon: Icon, children, delay = 0, accentColor = '#E8831A' }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white rounded-2xl overflow-hidden"
    style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}
  >
    {/* Card header */}
    <div className="flex items-center gap-3 px-6 py-4"
      style={{ background: `${accentColor}10`, borderBottom: `1px solid ${accentColor}20` }}>
      <div className="w-8 h-8 rounded-xl flex items-center justify-center"
        style={{ background: `${accentColor}20` }}>
        <Icon style={{ fontSize: 17, color: accentColor }} />
      </div>
      <h3 className="font-display text-base font-bold" style={{ color: '#1C1C1C' }}>{title}</h3>
    </div>
    <div className="px-6 py-4">{children}</div>
  </motion.div>
);

const Row = ({ label, value }) => (
  <div className="field-row">
    <span className="field-label">{label}</span>
    <span className="field-value">{value || '—'}</span>
  </div>
);

const FamilySection = () => {
  const { t } = useTranslation();
  const { biodata } = useLanguage();
  const f = biodata.family;

  return (
    <section id="family" className="section-pad wedge-top" style={{ background: '#FDF0E0' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('section_family')} title={t('section_family')} subtitle={t('subtitle_family')} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FCard title={t('field_fatherName') + ' & ' + t('field_motherName')} icon={PeopleIcon} delay={0}    accentColor="#1A5C5A">
            <Row label={t('field_fatherName')}       value={f.fatherName} />
            <Row label={t('field_fatherOccupation')} value={f.fatherOccupation} />
            <Row label={t('field_motherName')}       value={f.motherName} />
            <Row label={t('field_motherOccupation')} value={f.motherOccupation} />
          </FCard>

          <FCard title={t('field_sister1') + ' & ' + t('field_sister2')} icon={WomanIcon} delay={0.08} accentColor="#E8831A">
            <Row label={t('field_sister1')}       value={f.sister1Name} />
            <Row label={t('field_maritalStatus')} value={f.sister1MaritalStatus} />
            <Row label={t('field_sister2')}       value={f.sister2Name} />
            <Row label={t('field_maritalStatus')} value={f.sister2MaritalStatus} />
          </FCard>

          <FCard title={t('field_familyType')} icon={HomeIcon} delay={0.16} accentColor="#1A5C5A">
            <Row label={t('field_familyType')}   value={f.familyType} />
            <Row label={t('field_familyValues')} value={f.familyValues} />
            <Row label={t('field_nativePlace')}  value={f.nativePlace} />
          </FCard>

          <FCard title={t('field_maternalGrandfather')} icon={FavoriteIcon} delay={0.24} accentColor="#E8831A">
            <Row label={t('field_maternalGrandfather')} value={f.maternalGrandfatherName} />
            <Row label={t('field_maternalNativePlace')} value={f.maternalNativePlace} />
            <Row label={t('field_mamaName')}            value={f.mamaName} />
          </FCard>
        </div>

        {/* Background note */}
        {f.familyBackground && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 rounded-2xl p-6 flex items-start gap-4"
            style={{ background: 'rgba(26,92,90,0.06)', border: '1px solid rgba(26,92,90,0.12)' }}>
            <InfoOutlinedIcon style={{ color: '#1A5C5A', flexShrink: 0, marginTop: 2 }} />
            <div>
              <p className="field-label mb-1" style={{ color: '#1A5C5A' }}>{t('field_familyBackground')}</p>
              <p className="text-sm leading-relaxed" style={{ color: '#3D3530' }}>{f.familyBackground}</p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FamilySection;
