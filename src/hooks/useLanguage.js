import { useTranslation } from 'react-i18next';
import { useState, useEffect, useCallback } from 'react';
import biodataEn from '../data/biodata.en.json';
import biodataGu from '../data/biodata.gu.json';

const LANG_KEY = 'biodata_lang';

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState(
    localStorage.getItem(LANG_KEY) || 'en'
  );
  const [biodata, setBiodata] = useState(
    (localStorage.getItem(LANG_KEY) || 'en') === 'en' ? biodataEn : biodataGu
  );

  const switchLanguage = useCallback((lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem(LANG_KEY, lang);
    setCurrentLang(lang);
    setBiodata(lang === 'en' ? biodataEn : biodataGu);
  }, [i18n]);

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) || 'en';
    i18n.changeLanguage(saved);
    setCurrentLang(saved);
    setBiodata(saved === 'en' ? biodataEn : biodataGu);
  }, [i18n]);

  return { currentLang, switchLanguage, biodata, isGujarati: currentLang === 'gu' };
};
