import useAdminLinks from '@/hooks/use-admin-links';
import useImports from '@/hooks/use-imports';
import useTranslations from '@/hooks/use-translations';
import { Link } from '@inertiajs/react';
import { Globe, Sun } from 'lucide-react';
import React from 'react'

export default function AdminSidebar({ collapsed, setMobileOpen }: any) {
    const {appearance,toggleLanguage,toggleTheme}=useImports()
    const {isArabic,i18n,tCommon}=useTranslations()
     const {adminLinks}=useAdminLinks()
      const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
      
  return (
     <div className="flex flex-col h-full">
            {/* Logo */}
            <div className={`flex items-center gap-3 px-4 py-5 border-b border-orange-400/30 ${collapsed ? 'justify-center' : ''}`}>
                {/* <img className='w-9 h-9' 
                src={
                    appearance === "light"
                        ? settings?.logo ?? undefined
                        : settings?.dark_logo ?? undefined
                } 
                
                alt={settings?.title_ar || undefined} /> */}
                {!collapsed && (
                    <div className="min-w-0">
                        <p className="text-white font-bold text-sm truncate leading-tight">
                            {/* {isArabic ? settings?.title_ar : settings?.title_en} */}
                        </p>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {adminLinks.map((item) => {
                    const active = currentPath === item.href || (item.href !== '/vendor/dashboard' && currentPath.startsWith(item.href));
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.key}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                                ${active
                                    ? 'bg-white text-primary shadow-sm'
                                    : 'text-white hover:bg-white/10 hover:text-white'
                                }
                                ${collapsed ? 'justify-center' : ''}`}
                            title={collapsed ? tCommon(`${item.key}`) : undefined}
                        >
                            { <Icon size={18} className={`shrink-0 ${active ? 'text-primary' : ''}`} />}
                            {!collapsed && (
                                <span className="truncate">{tCommon(`${item.key}`)}</span>
                            )}
                            {!collapsed && active && (
                                <span className="ms-auto w-1.5 h-1.5 rounded-full bg-primary" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="border-t border-orange-400/30 p-3 space-y-1">

                <button
                    onClick={toggleLanguage}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white hover:bg-white/10 text-sm font-medium transition-all ${collapsed ? 'justify-center' : ''}`}
                >
                    <Globe size={16} className="shrink-0" />
                    {!collapsed && <span>{i18n.language === 'ar' ? 'English' : 'عربي'}</span>}
                </button>


                <button
                    onClick={() => toggleTheme()}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white hover:bg-white/10 text-sm font-medium transition-all ${collapsed ? 'justify-center' : ''}`}
                >
                    <Sun size={16} className="shrink-0" />
                    {!collapsed && <span>{appearance === 'dark' ? 'Light' : 'Dark'}</span>}
                </button>

            </div>
        </div>
  )
}
