import { Link } from '@inertiajs/react';
import { Home, LayoutGrid, Search, ShoppingBag, User } from 'lucide-react';
import useAuth from '@/hooks/use-auth';
import useTranslations from '@/hooks/use-translations';

interface StoreBottomNavProps {
    onOpenCategories?: () => void;
    onOpenSearch?: () => void;
}

export default function StoreBottomNav({
    onOpenCategories,
    onOpenSearch,
}: StoreBottomNavProps) {
    const { tHome } = useTranslations();
    const { auth } = useAuth();

    const accountHref = auth?.user ? '/dashboard' : '/login';

    return (
        <nav
            aria-label={tHome('open_menu')}
            className="fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden"
        >
            <div className="grid h-16 grid-cols-5 items-center px-2">
                <Link
                    href="/"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="flex flex-col items-center justify-center gap-1 py-1 text-primary transition-opacity active:opacity-75"
                >
                    <Home className="size-5" />
                    <span className="text-[11px] font-semibold">{tHome('bottom_home')}</span>
                </Link>

                <button
                    type="button"
                    onClick={onOpenCategories}
                    className="flex flex-col items-center justify-center gap-1 py-1 text-muted-foreground transition-colors hover:text-primary active:text-primary"
                >
                    <LayoutGrid className="size-5" />
                    <span className="text-[11px] font-medium">{tHome('bottom_categories')}</span>
                </button>

                <button
                    type="button"
                    onClick={onOpenSearch}
                    className="flex flex-col items-center justify-center gap-1 py-1 text-muted-foreground transition-colors hover:text-primary active:text-primary"
                >
                    <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
                        <Search className="size-4.5" />
                    </span>
                </button>

                <Link
                    href="/cart"
                    className="flex flex-col items-center justify-center gap-1 py-1 text-muted-foreground transition-colors hover:text-primary active:text-primary"
                >
                    <ShoppingBag className="size-5" />
                    <span className="text-[11px] font-medium">{tHome('bottom_cart')}</span>
                </Link>

                <Link
                    href={accountHref}
                    className="flex flex-col items-center justify-center gap-1 py-1 text-muted-foreground transition-colors hover:text-primary active:text-primary"
                >
                    <User className="size-5" />
                    <span className="text-[11px] font-medium">{tHome('bottom_account')}</span>
                </Link>
            </div>
        </nav>
    );
}
