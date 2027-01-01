import React from 'react';
import { Link } from '@inertiajs/react';
import {
    ChevronRight,
    Globe,
    Heart,
    LayoutGrid,
    Menu,
    Moon,
    Phone,
    Search,
    ShoppingBag,
    Sparkles,
    Sun,
    Tag,
    X,
} from 'lucide-react';
import AuthMenu from '@/components/auth-menu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import useSettings from '@/hooks/settings/use-settings';
import useImports from '@/hooks/use-imports';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { Category } from '@/types/category';

export type ProductTabKey = 'all' | 'featured' | 'popular' | 'on_sale';

interface StoreHeaderProps {
    categories?: Category[];
    selectedCategoryId?: number | null;
    onSelectCategory?: (categoryId: number | null) => void;
    onSelectProductTab?: (tab: ProductTabKey) => void;
    searchQuery?: string;
    onSearchChange?: (query: string) => void;
    onSearchSubmit?: (e?: React.FormEvent) => void;
    wishlistCount?: number;
    mobileMenuOpen?: boolean;
    onMobileMenuOpenChange?: (open: boolean) => void;
    searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

export default function StoreHeader({
    categories = [],
    selectedCategoryId = null,
    onSelectCategory,
    onSelectProductTab,
    searchQuery = '',
    onSearchChange,
    onSearchSubmit,
    wishlistCount = 0,
    mobileMenuOpen,
    onMobileMenuOpenChange,
    searchInputRef,
}: StoreHeaderProps) {
    const { tHome, isArabic } = useTranslations();
    const { toggleLanguage, toggleTheme, appearance } = useImports();
    const { getSettingValue } = useSettings();
    const [internalMenuOpen, setInternalMenuOpen] = React.useState(false);

    const isMenuOpen = mobileMenuOpen ?? internalMenuOpen;
    const setMenuOpen = onMobileMenuOpenChange ?? setInternalMenuOpen;

    const storeName = getSettingValue('site_name', tHome('store_name'));
    const supportPhone = getSettingValue('phone', tHome('support_phone'));

    const activeCategories = React.useMemo(
        () => categories.filter((c) => Boolean(c.is_active)),
        [categories]
    );

    const mainCategories = React.useMemo(
        () => activeCategories.filter((c) => c.parent_id === null),
        [activeCategories]
    );

    const getCategoryName = (cat: { name_ar: string; name_en?: string | null }) =>
        isArabic ? cat.name_ar : cat.name_en || cat.name_ar;

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleCategoryClick = (categoryId: number | null) => {
        onSelectCategory?.(categoryId);
        setMenuOpen(false);
        scrollToSection('products-section');
    };

    const handleTabNavClick = (tab: ProductTabKey) => {
        onSelectProductTab?.(tab);
        setMenuOpen(false);
        scrollToSection('products-section');
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (onSearchSubmit) {
            onSearchSubmit(e);
        }
        scrollToSection('products-section');
    };

    return (
        <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/85">
            {/* Top Utility Bar */}
            <div className="border-b border-border/50 bg-muted/40 text-xs text-muted-foreground">
                <div className="container mx-auto flex h-9 items-center justify-between gap-4 px-4">
                    <div className="flex items-center gap-4 truncate">
                        <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                            <Sparkles className="size-3.5 shrink-0" />
                            <span className="truncate">{tHome('top_promo')}</span>
                        </span>
                        <a
                            href={`tel:${supportPhone}`}
                            className="hidden items-center gap-1.5 transition-colors hover:text-primary md:inline-flex"
                        >
                            <Phone className="size-3.5" />
                            <span>{tHome('call_us')}</span>
                            <span className="font-semibold text-foreground" dir="ltr">
                                {supportPhone}
                            </span>
                        </a>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <button
                            type="button"
                            onClick={toggleLanguage}
                            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                        >
                            <Globe className="size-3.5" />
                            <span>{tHome('switch_language')}</span>
                        </button>

                        <span className="h-3.5 w-px bg-border" aria-hidden="true" />

                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={tHome('toggle_theme')}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                        >
                            {appearance === 'dark' ? (
                                <>
                                    <Sun className="size-3.5" />
                                    <span className="hidden sm:inline">{tHome('light_mode')}</span>
                                </>
                            ) : (
                                <>
                                    <Moon className="size-3.5" />
                                    <span className="hidden sm:inline">{tHome('dark_mode')}</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Header Row: Logo, Search, Actions */}
            <div className="container mx-auto flex h-16 items-center justify-between gap-3 px-4 md:h-20 md:gap-6">
                {/* Mobile Drawer Trigger + Brand Logo */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                    <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
                        <SheetTrigger asChild>
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="lg:hidden"
                                aria-label={tHome('open_menu')}
                            >
                                <Menu className="size-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side={isArabic ? 'right' : 'left'}
                            className="w-[85vw] max-w-sm overflow-y-auto p-0"
                        >
                            <SheetHeader className="border-b border-border/60 bg-muted/30 p-5 text-start">
                                <SheetTitle className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-black text-primary-foreground">
                                        {String(storeName).charAt(0).toUpperCase()}
                                    </span>
                                    <span>{storeName}</span>
                                </SheetTitle>
                            </SheetHeader>

                            <div className="space-y-6 p-5">
                                {/* Mobile Search */}
                                <form onSubmit={handleFormSubmit} className="relative">
                                    <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        value={searchQuery}
                                        onChange={(e) => onSearchChange?.(e.target.value)}
                                        placeholder={tHome('search_placeholder')}
                                        className="h-10 rounded-xl ps-9 pe-9 text-sm"
                                    />
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            onClick={() => onSearchChange?.('')}
                                            aria-label={tHome('clear_search')}
                                            className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                        >
                                            <X className="size-4" />
                                        </button>
                                    )}
                                </form>

                                {/* Primary Links */}
                                <nav aria-label={tHome('open_menu')} className="space-y-1">
                                    <Link
                                        href="/"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-primary bg-primary/10"
                                    >
                                        <span>{tHome('nav_home')}</span>
                                        <ChevronRight className="size-4 rtl:rotate-180" />
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => handleTabNavClick('all')}
                                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                                    >
                                        <span>{tHome('nav_shop')}</span>
                                        <ChevronRight className="size-4 rtl:rotate-180" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleTabNavClick('featured')}
                                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                                    >
                                        <span>{tHome('nav_featured')}</span>
                                        <ChevronRight className="size-4 rtl:rotate-180" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleTabNavClick('popular')}
                                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                                    >
                                        <span>{tHome('nav_popular')}</span>
                                        <ChevronRight className="size-4 rtl:rotate-180" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleTabNavClick('on_sale')}
                                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                                    >
                                        <span>{tHome('nav_offers')}</span>
                                        <ChevronRight className="size-4 rtl:rotate-180" />
                                    </button>
                                </nav>

                                {/* Categories Tree in Drawer */}
                                <div className="space-y-2 border-t border-border/60 pt-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            <LayoutGrid className="size-3.5 text-primary" />
                                            {tHome('browse_categories')}
                                        </h3>
                                        {selectedCategoryId !== null && (
                                            <button
                                                type="button"
                                                onClick={() => handleCategoryClick(null)}
                                                className="text-xs font-medium text-primary hover:underline"
                                            >
                                                {tHome('all_categories')}
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 gap-1.5">
                                        {(mainCategories.length > 0 ? mainCategories : activeCategories).map((cat) => {
                                            const subs = activeCategories.filter(
                                                (sub) => sub.parent_id === cat.id
                                            );
                                            const isSelected = selectedCategoryId === cat.id;

                                            return (
                                                <div key={cat.id} className="space-y-1">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCategoryClick(cat.id)}
                                                        className={cn(
                                                            'flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-sm font-medium transition-colors',
                                                            isSelected
                                                                ? 'bg-primary text-primary-foreground'
                                                                : 'hover:bg-muted text-foreground'
                                                        )}
                                                    >
                                                        <span>{getCategoryName(cat)}</span>
                                                        {subs.length > 0 && (
                                                            <Badge
                                                                variant={isSelected ? 'secondary' : 'outline'}
                                                                className="text-[10px]"
                                                            >
                                                                {subs.length}
                                                            </Badge>
                                                        )}
                                                    </button>
                                                    {subs.length > 0 && (
                                                        <div className="ms-3 flex flex-wrap gap-1.5 border-s border-border ps-3 pb-1">
                                                            {subs.map((sub) => (
                                                                <button
                                                                    key={sub.id}
                                                                    type="button"
                                                                    onClick={() => handleCategoryClick(sub.id)}
                                                                    className={cn(
                                                                        'rounded-md px-2.5 py-1 text-xs transition-colors',
                                                                        selectedCategoryId === sub.id
                                                                            ? 'bg-primary text-primary-foreground'
                                                                            : 'bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground'
                                                                    )}
                                                                >
                                                                    {getCategoryName(sub)}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>

                    {/* Brand Identity */}
                    <Link href="/" className="group flex items-center gap-2.5">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-base font-black text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
                            {String(storeName).charAt(0).toUpperCase()}
                        </span>
                        <div className="flex flex-col">
                            <span className="text-lg font-extrabold leading-none tracking-tight text-foreground sm:text-xl">
                                {storeName}
                            </span>
                            <span className="mt-0.5 hidden text-[11px] font-medium text-muted-foreground sm:block">
                                {tHome('store_tagline')}
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Desktop Search Form */}
                <form
                    onSubmit={handleFormSubmit}
                    className="hidden flex-1 max-w-xl items-center md:flex"
                >
                    <div className="relative flex w-full items-center">
                        <Search className="pointer-events-none absolute start-3.5 size-4 text-muted-foreground" />
                        <Input
                            ref={searchInputRef}
                            type="search"
                            value={searchQuery}
                            onChange={(e) => onSearchChange?.(e.target.value)}
                            placeholder={tHome('search_placeholder')}
                            aria-label={tHome('search_placeholder')}
                            className="h-11 rounded-full border-border/80 bg-muted/40 ps-10 pe-24 text-sm transition-colors focus-visible:bg-background"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => onSearchChange?.('')}
                                aria-label={tHome('clear_search')}
                                className="absolute end-20 rounded-full p-1 text-muted-foreground hover:text-foreground"
                            >
                                <X className="size-3.5" />
                            </button>
                        )}
                        <Button
                            type="submit"
                            size="sm"
                            className="absolute end-1.5 h-8 rounded-full px-4 text-xs font-semibold"
                        >
                            {tHome('search_button')}
                        </Button>
                    </div>
                </form>

                {/* Header Action Controls */}
                <div className="flex items-center gap-1.5 sm:gap-3">
                    <button
                        type="button"
                        onClick={() => handleTabNavClick('featured')}
                        aria-label={tHome('wishlist')}
                        className="relative inline-flex size-10 items-center justify-center rounded-full border border-transparent text-foreground transition-colors hover:border-border hover:bg-accent hover:text-primary"
                    >
                        <Heart className="size-5" />
                        {wishlistCount > 0 && (
                            <span className="absolute -top-0.5 -end-0.5 flex size-4.5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                {wishlistCount}
                            </span>
                        )}
                    </button>

                    <Link
                        href="/cart"
                        aria-label={tHome('cart')}
                        className="relative inline-flex h-10 items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary"
                    >
                        <ShoppingBag className="size-4.5 text-primary" />
                        <span className="hidden sm:inline">{tHome('cart')}</span>
                    </Link>

                    <div className="hidden sm:block">
                        <AuthMenu />
                    </div>
                </div>
            </div>

            {/* Bottom Navigation Bar (Desktop Molla NavigationMenu) */}
            <div className="hidden border-t border-border/60 bg-background lg:block">
                <div className="container mx-auto flex h-12 items-center justify-between gap-4 px-4">
                    <div className="flex items-center gap-2">
                        <NavigationMenu viewport={false}>
                            <NavigationMenuList className="gap-1">
                                {/* Browse Categories Dropdown */}
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className="h-10 gap-2 rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground data-[state=open]:bg-primary/90">
                                        <LayoutGrid className="size-4" />
                                        <span>{tHome('browse_categories')}</span>
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent className="z-50 min-w-[560px] rounded-xl border border-border bg-popover p-4 shadow-xl">
                                        <div className="mb-3 flex items-center justify-between border-b border-border/60 pb-2">
                                            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                                {tHome('all_categories')}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => handleCategoryClick(null)}
                                                className="text-xs font-semibold text-primary hover:underline"
                                            >
                                                {tHome('view_all_products')}
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            {(mainCategories.length > 0 ? mainCategories : activeCategories).map(
                                                (cat) => {
                                                    const subs = activeCategories.filter(
                                                        (sub) => sub.parent_id === cat.id
                                                    );
                                                    return (
                                                        <div
                                                            key={cat.id}
                                                            className="space-y-1.5 rounded-lg p-2 transition-colors hover:bg-muted/50"
                                                        >
                                                            <button
                                                                type="button"
                                                                onClick={() => handleCategoryClick(cat.id)}
                                                                className={cn(
                                                                    'flex w-full items-center justify-between text-start text-sm font-bold transition-colors hover:text-primary',
                                                                    selectedCategoryId === cat.id && 'text-primary'
                                                                )}
                                                            >
                                                                <span>{getCategoryName(cat)}</span>
                                                                <ChevronRight className="size-3.5 text-muted-foreground rtl:rotate-180" />
                                                            </button>
                                                            {subs.length > 0 && (
                                                                <div className="flex flex-wrap gap-1">
                                                                    {subs.map((sub) => (
                                                                        <button
                                                                            key={sub.id}
                                                                            type="button"
                                                                            onClick={() =>
                                                                                handleCategoryClick(sub.id)
                                                                            }
                                                                            className={cn(
                                                                                'rounded-md px-2 py-0.5 text-xs transition-colors',
                                                                                selectedCategoryId === sub.id
                                                                                    ? 'bg-primary text-primary-foreground'
                                                                                    : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                                                                            )}
                                                                        >
                                                                            {getCategoryName(sub)}
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                }
                                            )}
                                        </div>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>

                                {/* Primary Nav Links */}
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href="/"
                                            aria-current="page"
                                            className="h-10 justify-center rounded-lg px-4 text-sm font-semibold text-primary underline decoration-primary/60 decoration-2 underline-offset-8"
                                        >
                                            {tHome('nav_home')}
                                        </Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <button
                                        type="button"
                                        onClick={() => handleTabNavClick('all')}
                                        className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                                    >
                                        {tHome('nav_shop')}
                                    </button>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <button
                                        type="button"
                                        onClick={() => handleTabNavClick('featured')}
                                        className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                                    >
                                        {tHome('nav_featured')}
                                    </button>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <button
                                        type="button"
                                        onClick={() => handleTabNavClick('popular')}
                                        className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                                    >
                                        {tHome('nav_popular')}
                                    </button>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <button
                                        type="button"
                                        onClick={() => handleTabNavClick('on_sale')}
                                        className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                                    >
                                        {tHome('nav_offers')}
                                    </button>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <button
                                        type="button"
                                        onClick={() => scrollToSection('brands-section')}
                                        className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                                    >
                                        {tHome('nav_brands')}
                                    </button>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    {/* Molla-style Clearance Highlight */}
                    <button
                        type="button"
                        onClick={() => handleTabNavClick('on_sale')}
                        className="inline-flex items-center gap-2 text-xs font-bold text-primary transition-opacity hover:opacity-80"
                    >
                        <Tag className="size-3.5" />
                        <span>{tHome('clearance_badge')}</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
