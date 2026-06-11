import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeader from '../common/SectionHeader';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ExtensionIcon from '@mui/icons-material/Extension';
import FlightIcon from '@mui/icons-material/Flight';
import SportsIcon from '@mui/icons-material/Sports';
import StarIcon from '@mui/icons-material/Star';
import TranslateIcon from '@mui/icons-material/Translate';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';

const tagStyles = ['saffron', 'teal', 'sand', 'saffron', 'teal', 'sand'];

const TagGroup = ({ label, items, icon: Icon, delay = 0 }) => {
  if (!items?.length) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.45, delay }}
      className="bg-white rounded-2xl p-5" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
      <div className="flex items-center gap-2 mb-3">
        <Icon style={{ fontSize: 16, color: '#1A5C5A' }} />
        <span className="field-label" style={{ color: '#1A5C5A' }}>{label}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <motion.span key={i} whileHover={{ scale: 1.06, y: -1 }}
            className={`bio-tag ${tagStyles[i % tagStyles.length]}`}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay + i * 0.04 }}>
            {item}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

const LifestyleSection = () => {
  const { t } = useTranslation();
  const { biodata } = useLanguage();
  const l = biodata.lifestyle;

  return (
    <section id="lifestyle" className="section-pad wedge-bottom" style={{ background: '#FBF8F2' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('section_lifestyle')} title={t('section_lifestyle')} subtitle={t('subtitle_lifestyle')} />

        {/* Food preference hero card */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-5 rounded-2xl p-6 mb-6 max-w-sm mx-auto md:mx-0"
          style={{ background: 'linear-gradient(135deg, #1A5C5A, #2A8C89)', boxShadow: '0 6px 24px rgba(26,92,90,0.25)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.15)' }}>
            <RestaurantIcon style={{ color: 'white', fontSize: 24 }} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {t('field_foodPreference')}
            </p>
            <p className="font-display text-xl font-bold text-white">{l.foodPreference}</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <TagGroup label={t('field_hobbies')}            items={l.hobbies}            icon={ExtensionIcon}    delay={0.05} />
          <TagGroup label={t('field_interests')}          items={l.interests}          icon={EmojiObjectsIcon} delay={0.1}  />
          <TagGroup label={t('field_languages')}          items={l.languagesKnown}     icon={TranslateIcon}    delay={0.15} />
          <TagGroup label={t('field_travelInterests')}    items={l.travelInterests}    icon={FlightIcon}       delay={0.2}  />
          <TagGroup label={t('field_sportsInterests')}    items={l.sportsInterests}    icon={SportsIcon}       delay={0.25} />
          <TagGroup label={t('field_personalityTraits')}  items={l.personalityTraits}  icon={StarIcon}         delay={0.3}  />
          <div className="sm:col-span-2 lg:col-span-3">
            <TagGroup label={t('field_favouriteActivities')} items={l.favouriteActivities} icon={FavoriteIcon} delay={0.35} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifestyleSection;
