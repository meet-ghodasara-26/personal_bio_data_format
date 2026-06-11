import React from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeader from '../common/SectionHeader';
import InfoCard from '../common/InfoCard';
import PersonIcon from '@mui/icons-material/Person';
import CakeIcon from '@mui/icons-material/Cake';
import HeightIcon from '@mui/icons-material/Height';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import GroupsIcon from '@mui/icons-material/Groups';
import HomeIcon from '@mui/icons-material/Home';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const PersonalSection = () => {
  const { t } = useTranslation();
  const { biodata } = useLanguage();
  const p = biodata.personal;

  const fields = [
    { key: 'field_fullName',         value: p.fullName,          icon: PersonIcon,        variant: 'saffron' },
    { key: 'field_dob',              value: p.dateOfBirth,       icon: CakeIcon,          variant: 'teal' },
    { key: 'field_age',              value: p.age,               icon: CakeIcon,          variant: 'saffron' },
    { key: 'field_height',           value: p.height,            icon: HeightIcon,        variant: 'teal' },
    { key: 'field_weight',           value: p.weight,            icon: FitnessCenterIcon, variant: 'saffron' },
    { key: 'field_caste',            value: p.caste,             icon: GroupsIcon,        variant: 'teal' },
    { key: 'field_subCaste',         value: p.subCaste,          icon: GroupsIcon,        variant: 'saffron' },
    { key: 'field_currentAddress',   value: p.currentAddress,    icon: LocationOnIcon,    variant: 'teal' },
    { key: 'field_permanentAddress', value: p.permanentAddress,  icon: HomeIcon,          variant: 'saffron' },
  ];

  return (
    <section id="personal" className="section-pad wedge-bottom" style={{ background: '#FBF8F2' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('section_personal')}
          title={t('section_personal')}
          subtitle={t('subtitle_personal')}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fields.map((f, i) => (
            <InfoCard key={f.key} icon={f.icon} label={t(f.key)} value={f.value} delay={i * 0.05} variant={f.variant} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PersonalSection;
