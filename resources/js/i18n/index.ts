import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Arabic Files
import arCommon from './locales/ar/common.json'
import arAuth from './locales/ar/auth.json'
import arBanner from './locales/ar/banners.json'
import arCategories from './locales/ar/categories.json'
import arBrands from './locales/ar/brands.json'
import arProducts from './locales/ar/products.json'
import arSuppliers from './locales/ar/suppliers.json'
import arHome from './locales/ar/home.json'

// English Files
import enCommon from './locales/en/common.json'
import enAuth from './locales/en/auth.json'
import enBanner from './locales/en/banners.json'
import enCategories from './locales/en/categories.json'
import enBrands from './locales/en/brands.json'
import enProducts from './locales/en/products.json'
import enSuppliers from './locales/en/suppliers.json'
import enHome from './locales/en/home.json'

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
        brands: enBrands,
        products: enProducts,
        suppliers: enSuppliers,
        home: enHome,
      },
      ar: { 
        common: arCommon,
        auth:arAuth ,
        banners:arBanner,
        categories: arCategories,
        brands: arBrands,
        products: arProducts,
        suppliers: arSuppliers,
        home: arHome,
      },
    },
    lng: 'ar',
    fallbackLng: 'ar',
    defaultNS: 'common',
        ns: [
          'common',
          'auth',
          'banners',
          'categories',
          'brands',
          'products',
          'suppliers',
          'home'
        ],
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
