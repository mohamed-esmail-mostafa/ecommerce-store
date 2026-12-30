import AuthMenu from '@/components/auth-menu'
import { Button } from '@/components/ui/button'
import useImports from '@/hooks/use-imports'
import useTranslations from '@/hooks/use-translations'
import { Menu, Moon, Sun } from 'lucide-react'
import React from 'react'

export default function AdminHeader({ title }: any) {
    const { toggleLanguage, toggleTheme, appearance } = useImports()
    const {isArabic}=useTranslations()
    return (
        <header className="sticky top-0 z-20 h-14 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-xs flex items-center px-4 gap-3">
            <button
                className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
            // onClick={() => setMobileOpen(true)}
            >
                <Menu size={20} />
            </button>
            <div className="flex-1">
                <h1 className="text-sm font-semibold text-gray-800 dark:text-white">{title}</h1>
            </div>

            {/* <ThemeToggle />
            <LanguageToggle /> */}
            <Button onClick={() => toggleLanguage()}>
               {isArabic ? "English" :"Arabic"}
            </Button>
            <Button size="icon" onClick={() => toggleTheme()}>
                {appearance === "light" ? <Moon /> : <Sun />}
            </Button>
            <AuthMenu />
        </header>
    )
}
