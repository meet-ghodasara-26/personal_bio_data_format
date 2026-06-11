import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeader from '../common/SectionHeader';
import SchoolIcon from '@mui/icons-material/School';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const EducationSection = () => {
  const { t } = useTranslation();
  const { biodata } = useLanguage();
  const e = biodata.education;

  const steps = [
    { icon: EmojiEventsIcon,     label: t('field_highestQualification'), value: e.highestQualification, color: '#E8831A' },
    { icon: MenuBookIcon,        label: t('field_degree'),               value: e.degree,               color: '#1A5C5A' },
    { icon: SchoolIcon,          label: t('field_college'),              value: e.college,               color: '#E8831A' },
    { icon: AccountBalanceIcon,  label: t('field_university'),           value: e.university,            color: '#1A5C5A' },
    { icon: CalendarMonthIcon,   label: t('field_passingYear'),          value: e.passingYear,           color: '#E8831A' },
  ];

  return (
    <section id="education" className="section-pad wedge-top" style={{ background: '#EAF4F3' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t('section_education')} title={t('section_education')} subtitle={t('subtitle_education')} />

        <div className="relative">
          {/* Vertical line */}
          <div className="timeline-line hidden sm:block" />

          <div className="flex flex-col gap-5">
            {steps.map((s, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-5 sm:pl-14"
              >
                {/* Dot */}
                <div className="timeline-dot hidden sm:flex absolute left-0"
                  style={{ background: s.color, top: `${i * 96 + 20}px` }}>
                  <s.icon style={{ fontSize: 18, color: 'white' }} />
                </div>

                {/* Card */}
                <div className={`accent-card flex-1 p-5 flex items-center gap-4 ${i % 2 === 0 ? '' : 'teal-bar'}`}>
                  {/* Mobile icon */}
                  <div className="sm:hidden flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${s.color}18` }}>
                    <s.icon style={{ color: s.color, fontSize: 18 }} />
                  </div>
                  <div>
                    <p className="field-label">{s.label}</p>
                    <p className="field-value text-base font-semibold">{s.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
