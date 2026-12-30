import { IconNode,Settings2,Settings2Icon,ShoppingBag } from 'lucide-react'
import React from 'react'
import useTranslations from './use-translations'

export default function useAdminLinks() {
    const {tCommon}=useTranslations()
    const adminLinks = [
        {
            key: 'settings',
            href: '/settings/page',
            icon: Settings2,
            label:tCommon("settings")
        },
        {
            key: 'banners',
            href: '/banners/page',
            icon: Settings2,
            label:tCommon("banners")
        },
        {
            key: 'categories',
            href: '/categories/page',
            icon: Settings2,
            label:tCommon("categories")
        },
    ]
  return {
    adminLinks
  }
}
