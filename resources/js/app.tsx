/// <reference types="vite-plugin-pwa/client" />
import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';
import "@/i18n/index";
import QueryProvider from './providers/query-provider';
const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
import { registerSW } from 'virtual:pwa-register';




registerSW({
    immediate: true,

    onOfflineReady() {
        console.log('PWA is ready to work offline');
    },

    onNeedRefresh() {
        console.log('A new version of the app is available.');
    },
});



void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                // return [AppLayout, SettingsLayout];
                return null
            default:
                return null;
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <QueryProvider>
                <TooltipProvider delayDuration={0}>
                    {app}
                    <Toaster />
                </TooltipProvider>
            </QueryProvider>

        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
