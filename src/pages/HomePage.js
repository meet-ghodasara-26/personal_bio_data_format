import React from 'react';
import { motion } from 'framer-motion';

// Layout
import Navbar          from '../components/layout/Navbar';
import ScrollProgress  from '../components/layout/ScrollProgress';
import BackToTop       from '../components/layout/BackToTop';
import Footer          from '../components/layout/Footer';

// Sections
import HeroSection      from '../components/sections/HeroSection';
import PersonalSection  from '../components/sections/PersonalSection';
import EducationSection from '../components/sections/EducationSection';
import CareerSection    from '../components/sections/CareerSection';
import FamilySection    from '../components/sections/FamilySection';
import LifestyleSection from '../components/sections/LifestyleSection';
import GallerySection   from '../components/sections/GallerySection';
import ContactSection   from '../components/sections/ContactSection';
import SocialSection    from '../components/sections/SocialSection';
import ShareSection     from '../components/sections/ShareSection';

// UI
import MobileActionBar  from '../components/ui/MobileActionBar';

const HomePage = () => (
  <motion.div id="biodata-root" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
    <ScrollProgress />
    <Navbar />
    <main>
      <HeroSection />
      <PersonalSection />
      <EducationSection />
      <CareerSection />
      <FamilySection />
      <LifestyleSection />
      <GallerySection />
      <ContactSection />
      <SocialSection />
      <ShareSection />
    </main>
    <Footer />
    <BackToTop />
    <MobileActionBar />
  </motion.div>
);

export default HomePage;
