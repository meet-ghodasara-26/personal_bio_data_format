import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navbar
      nav_home: 'Home',
      nav_personal: 'Personal',
      nav_education: 'Education',
      nav_career: 'Career',
      nav_family: 'Family',
      nav_lifestyle: 'Lifestyle',
      nav_gallery: 'Gallery',
      nav_contact: 'Contact',

      // Hero
      hero_download_pdf: 'Download PDF',
      hero_print: 'Print Biodata',
      hero_share: 'Share',
      hero_contact_family: 'Contact Family',

      // Section Titles
      section_personal: 'Personal Details',
      section_education: 'Education Details',
      section_career: 'Career & Professional',
      section_family: 'Family Details',
      section_lifestyle: 'Lifestyle & Interests',
      section_gallery: 'Photo Gallery',
      section_contact: 'Contact Information',
      section_social: 'Social Profiles',
      section_share: 'Share Profile',

      // Personal Fields
      field_fullName: 'Full Name',
      field_dob: 'Date of Birth',
      field_age: 'Age',
      field_height: 'Height',
      field_weight: 'Weight',
      field_caste: 'Caste',
      field_subCaste: 'Sub Caste',
      field_currentAddress: 'Current Address',
      field_permanentAddress: 'Permanent Address',

      // Education Fields
      field_highestQualification: 'Highest Qualification',
      field_degree: 'Degree',
      field_college: 'College',
      field_university: 'University',
      field_passingYear: 'Passing Year',

      // Career Fields
      field_occupation: 'Occupation',
      field_company: 'Company',
      field_designation: 'Designation',
      field_workLocation: 'Work Location',

      // Family Fields
      field_fatherName: 'Father\'s Name',
      field_fatherOccupation: 'Father\'s Occupation',
      field_motherName: 'Mother\'s Name',
      field_motherOccupation: 'Mother\'s Occupation',
      field_sister1: 'Sister 1',
      field_sister2: 'Sister 2',
      field_maritalStatus: 'Marital Status',
      field_familyType: 'Family Type',
      field_familyValues: 'Family Values',
      field_nativePlace: 'Native Place',
      field_familyBackground: 'Family Background',
      field_maternalGrandfather: 'Maternal Grandfather',
      field_maternalNativePlace: 'Maternal Native Place',
      field_mamaName: 'Mama (Uncle)',

      // Lifestyle Fields
      field_foodPreference: 'Food Preference',
      field_hobbies: 'Hobbies',
      field_interests: 'Interests',
      field_languages: 'Languages Known',
      field_travelInterests: 'Travel Interests',
      field_sportsInterests: 'Sports Interests',
      field_personalityTraits: 'Personality Traits',
      field_favouriteActivities: 'Favourite Activities',

      // Contact Fields
      field_mobile: 'Mobile',
      field_whatsapp: 'WhatsApp',
      field_email: 'Email',
      field_familyContact: 'Family Contact',
      field_address: 'Address',

      // Actions
      action_call: 'Call Now',
      action_whatsapp: 'WhatsApp',
      action_email: 'Send Email',
      action_copy_link: 'Copy Link',
      action_share: 'Share Profile',
      action_download_qr: 'Download QR',
      action_view: 'View Profile',
      action_copied: 'Link Copied!',
      action_generating_pdf: 'Generating PDF...',
      action_pdf_success: 'PDF Downloaded Successfully!',
      action_pdf_error: 'Failed to generate PDF. Please try again.',

      // Subtitles
      subtitle_personal: 'All essential personal information',
      subtitle_education: 'Academic qualifications and achievements',
      subtitle_career: 'Professional journey and work details',
      subtitle_family: 'Our family background and values',
      subtitle_lifestyle: 'Interests, hobbies and personality',
      subtitle_gallery: 'A glimpse into life\'s beautiful moments',
      subtitle_contact: 'Get in touch with us',
      subtitle_social: 'Connect on social media',
      subtitle_share: 'Share this biodata with others',

      // Share section
      share_profile_link: 'Profile Link',
      share_scan_qr: 'Scan QR Code',
      share_via: 'Share Via',
      share_whatsapp: 'WhatsApp',
      share_copy: 'Copy Link',

      // Footer
      footer_made_with: 'Made with',
      footer_for: 'for',
      footer_family: 'Family',
    }
  },
  gu: {
    translation: {
      // Navbar
      nav_home: 'હોમ',
      nav_personal: 'વ્યક્તિગત',
      nav_education: 'શિક્ષણ',
      nav_career: 'કારકિર્દી',
      nav_family: 'કુટુંબ',
      nav_lifestyle: 'જીવનશૈલી',
      nav_gallery: 'ગેલેરી',
      nav_contact: 'સંપર્ક',

      // Hero
      hero_download_pdf: 'PDF ડાઉનલોડ',
      hero_print: 'પ્રિન્ટ કરો',
      hero_share: 'શેર કરો',
      hero_contact_family: 'કુટુંબ સંપર્ક',

      // Section Titles
      section_personal: 'વ્યક્તિગત વિગતો',
      section_education: 'શૈક્ષણિક વિગતો',
      section_career: 'કારકિર્દી અને વ્યવસાય',
      section_family: 'કુટુંબ વિગતો',
      section_lifestyle: 'જીવનશૈલી અને રુચિ',
      section_gallery: 'ફોટો ગેલેરી',
      section_contact: 'સંપર્ક માહિતી',
      section_social: 'સોશ્યલ પ્રોફાઈલ',
      section_share: 'પ્રોફાઈલ શેર',

      // Personal Fields
      field_fullName: 'પૂરું નામ',
      field_dob: 'જન્મ તારીખ',
      field_age: 'ઉંમર',
      field_height: 'ઊંચાઈ',
      field_weight: 'વજન',
      field_caste: 'જ્ઞાતિ',
      field_subCaste: 'પેટા જ્ઞાતિ',
      field_currentAddress: 'હાલનું સરનામું',
      field_permanentAddress: 'કાયમી સરનામું',

      // Education Fields
      field_highestQualification: 'સૌથી ઊંચી લાયકાત',
      field_degree: 'ડિગ્રી',
      field_college: 'કૉલેજ',
      field_university: 'યુનિવર્સિટી',
      field_passingYear: 'પાસ વર્ષ',

      // Career Fields
      field_occupation: 'વ્યવસાય',
      field_company: 'કંપની',
      field_designation: 'હોદ્દો',
      field_workLocation: 'કામ સ્થળ',

      // Family Fields
      field_fatherName: 'પિતાનું નામ',
      field_fatherOccupation: 'પિતાનો વ્યવસાય',
      field_motherName: 'માતાનું નામ',
      field_motherOccupation: 'માતાનો વ્યવસાય',
      field_sister1: 'બહેન ૧',
      field_sister2: 'બહેન ૨',
      field_maritalStatus: 'વૈવાહિક સ્થિતિ',
      field_familyType: 'કુટુંબ પ્રકાર',
      field_familyValues: 'કૌટુંબિક મૂલ્યો',
      field_nativePlace: 'વતન',
      field_familyBackground: 'કૌટુંબિક પૃષ્ઠભૂમિ',
      field_maternalGrandfather: 'નાના',
      field_maternalNativePlace: 'મોસાળ (નાનાનું વતન)',
      field_mamaName: 'મામા',

      // Lifestyle Fields
      field_foodPreference: 'ખોરાક પ્રાધાન્ય',
      field_hobbies: 'શોખ',
      field_interests: 'રુચિ',
      field_languages: 'જાણીતી ભાષાઓ',
      field_travelInterests: 'પ્રવાસ રુચિ',
      field_sportsInterests: 'રમત-ગમત રુચિ',
      field_personalityTraits: 'વ્યક્તિત્વ',
      field_favouriteActivities: 'પ્રિય પ્રવૃત્તિઓ',

      // Contact Fields
      field_mobile: 'મોબાઈલ',
      field_whatsapp: 'વ્હૉટ્સઍપ',
      field_email: 'ઈ-મેઈલ',
      field_familyContact: 'કુટુંબ સંપર્ક',
      field_address: 'સરનામું',

      // Actions
      action_call: 'ફોન કરો',
      action_whatsapp: 'વ્હૉટ્સઍપ',
      action_email: 'ઈ-મેઈલ',
      action_copy_link: 'લિંક કૉપિ',
      action_share: 'પ્રોફાઈલ શેર',
      action_download_qr: 'QR ડાઉનલોડ',
      action_view: 'પ્રોફાઈલ જુઓ',
      action_copied: 'લિંક કૉપિ થઈ!',
      action_generating_pdf: 'PDF બનાવાઈ રહ્યો છે...',
      action_pdf_success: 'PDF સફળતાપૂર્વક ડાઉનલોડ!',
      action_pdf_error: 'PDF બનાવવામાં ભૂલ. ફરી પ્રયાસ કરો.',

      // Subtitles
      subtitle_personal: 'તમામ જરૂરી વ્યક્તિગત માહિતી',
      subtitle_education: 'શૈક્ષણિક લાયકાત અને સિદ્ધિઓ',
      subtitle_career: 'વ્યવસાયિક સફર અને કાર્ય વિગતો',
      subtitle_family: 'અમારી કૌટુંબિક પૃષ્ઠભૂમિ અને મૂલ્યો',
      subtitle_lifestyle: 'રુચિ, શોખ અને વ્યક્તિત્વ',
      subtitle_gallery: 'જીવનના સુંદર ક્ષણોની ઝલક',
      subtitle_contact: 'અમારો સંપર્ક કરો',
      subtitle_social: 'સોશ્યલ મીડિયા પર જોડાઓ',
      subtitle_share: 'આ બાયોડેટા અન્ય સાથે શેર કરો',

      // Share section
      share_profile_link: 'પ્રોફાઈલ લિંક',
      share_scan_qr: 'QR કોડ સ્કૅન કરો',
      share_via: 'આ રીતે શેર કરો',
      share_whatsapp: 'વ્હૉટ્સઍપ',
      share_copy: 'લિંક કૉપિ',

      // Footer
      footer_made_with: 'સાથે બનાવ્યું',
      footer_for: 'માટે',
      footer_family: 'કુટુંબ',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('biodata_lang') || 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
