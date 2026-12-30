import type { Auth } from '@/types/auth';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}


declare module '@inertiajs/core' {
    interface PageProps {
        name: string;
        auth: {
            user: any;
        };
        sidebarOpen: boolean;
        settings: Setting[];
    }
}
