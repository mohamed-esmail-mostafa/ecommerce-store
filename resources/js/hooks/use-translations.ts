import React from 'react'
import { useTranslation } from 'react-i18next';

export default function useTranslations() {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.resolvedLanguage || i18n.language;
    const isArabic = currentLanguage === 'ar';
    const { t: tCommon } = useTranslation("common")
    const { t: tAuth } = useTranslation("auth")
    const { t: tBanners } = useTranslation("banners")
    const { t: tCategories } = useTranslation("categories")
    const { t: tBrands } = useTranslation("brands")
    const { t: tProducts } = useTranslation("products")
    const { t: tSuppliers } = useTranslation("suppliers")
    const { t: tHome } = useTranslation("home")
    return {
        t, 
        i18n, 
        isArabic,
        tCommon,
        tAuth,
        tBanners,
        tCategories,
        tBrands,
        tProducts,
        tSuppliers,
        tHome
    }
}
