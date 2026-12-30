
import { Download, Loader2 } from 'lucide-react';
import { usePwaInstall } from '@/hooks/use-pwa-install';
import { Button } from './ui/button';
import useTranslations from '@/hooks/use-translations';

interface InstallAppButtonProps {
    className?: string;
}

export default function PWAinstallBtn({
    className = '',
}: InstallAppButtonProps) {
    const { isInstalled, isInstalling, triggerInstall } = usePwaInstall();

    if (isInstalled) return null;
    const {tCommon}=useTranslations()

    return (
        <div className='flex fixed bottom-18 right-5'>
            <Button
                type="button"
                onClick={() => triggerInstall()}
                disabled={isInstalling}
                className={`inline-flex items-center justify-center  rounded-lg hover:bg-accent transition-colors disabled:opacity-50 ${className}`}
            >
               <div className='flex items-center justify-between gap-3'>
                <span>{tCommon("install-app")}</span>
                 {isInstalling ? (
                    <Loader2 className="size-5 animate-spin" />
                ) : (
                    <Download className="size-5" />
                )}
               </div>
            </Button>
        </div>
    );
}
