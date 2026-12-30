import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Arabic Files
import arCommon from './locales/ar/common.json'
import arAuth from './locales/ar/auth.json'
import arBanner from './locales/ar/banners.json'
import arCategories from './locales/ar/categories.json'

// English Files
import enCommon from './locales/en/common.json'
import enAuth from './locales/en/auth.json'
import enBanner from './locales/en/banners.json'
import enCategories from './locales/en/categories.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { 
        common: enCommon,
        auth:enAuth,
        banners:enBanner,
        categories: enCategories,
      },
      ar: { 
        common: arCommon,
        auth:arAuth ,
        banners:arBanner,
        categories: arCategories,
      },
    },
    lng: 'ar',
    fallbackLng: 'ar',
    defaultNS: 'common',
        ns: [
          'common',
          'auth',
          'banners',
          'categories'
        ],
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
