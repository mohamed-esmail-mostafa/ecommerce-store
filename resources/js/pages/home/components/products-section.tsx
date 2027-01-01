import React from 'react';
import { RefreshCw, Sparkles, X } from 'lucide-react';
import StoreProductCard from '@/components/store/store-product-card';
import { ProductTabKey } from '@/components/store/store-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { Category } from '@/types/category';
import { Product } from '@/types/product';

interface ProductsSectionProps {
    products: Product[];
    categories?: Category[];
    isLoading?: boolean;
    isError?: boolean;
    onRetry?: () => void;
    activeTab: ProductTabKey;
    onTabChange: (tab: ProductTabKey) => void;
    selectedCategoryId: number | null;
    onClearCategory: () => void;
    selectedBrandName: string | null;
    onClearBrand: () => void;
    searchQuery: string;
    onClearSearch: () => void;
    onClearAllFilters: () => void;
    wishlistIds: number[];
    onToggleWishlist: (product: Product) => void;
    onQuickView: (product: Product) => void;
}

export default function ProductsSection({
    products,
    categories = [],
    isLoading = false,
    isError = false,
    onRetry,
    activeTab,
    onTabChange,
    selectedCategoryId,
    onClearCategory,
    selectedBrandName,
    onClearBrand,
    searchQuery,
    onClearSearch,
    onClearAllFilters,
    wishlistIds,
    onToggleWishlist,
    onQuickView,
}: ProductsSectionProps) {
    const { tHome, isArabic } = useTranslations();

    const tabs: { key: ProductTabKey; label: string }[] = [
        { key: 'all', label: tHome('tab_all') },
        { key: 'featured', label: tHome('tab_featured') },
        { key: 'popular', label: tHome('tab_popular') },
        { key: 'on_sale', label: tHome('tab_on_sale') },
    ];

    const selectedCategory = React.useMemo(
        () => categories.find((c) => c.id === selectedCategoryId) || null,
        [categories, selectedCategoryId]
    );

    const matchingCategoryIds = React.useMemo(() => {
        if (selectedCategoryId === null) return null;
        const childIds = categories
            .filter((c) => c.parent_id === selectedCategoryId)
            .map((c) => c.id);
        return new Set([selectedCategoryId, ...childIds]);
    }, [categories, selectedCategoryId]);

    const filteredProducts = React.useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return products.filter((product) => {
            if (!product.is_active) return false;

            if (activeTab === 'featured' && !product.is_featured) return false;
            if (activeTab === 'popular' && !product.is_popular) return false;
            if (activeTab === 'on_sale') {
                const priceNum = Number(product.price) || 0;
                const saleNum =
                    product.sale_price !== null && product.sale_price !== undefined
                        ? Number(product.sale_price)
                        : null;
                if (saleNum === null || saleNum >= priceNum) return false;
            }

            if (matchingCategoryIds && !matchingCategoryIds.has(product.category_id)) {
                return false;
            }

            if (selectedBrandName) {
                const prodBrand =
                    product.brand_model?.name || product.brandModel?.name || product.brand || '';
                if (prodBrand !== selectedBrandName) return false;
            }

            if (q) {
                const titleMatch = product.title?.toLowerCase().includes(q);
                const descMatch = product.description?.toLowerCase().includes(q);
                const brandMatch = (
                    product.brand_model?.name ||
                    product.brandModel?.name ||
                    product.brand ||
                    ''
                )
                    .toLowerCase()
                    .includes(q);
                const catMatch =
                    product.category?.name_ar?.toLowerCase().includes(q) ||
                    product.category?.name_en?.toLowerCase().includes(q);
                if (!titleMatch && !descMatch && !brandMatch && !catMatch) return false;
            }

            return true;
        });
    }, [products, activeTab, matchingCategoryIds, selectedBrandName, searchQuery]);

    const hasFilters =
        selectedCategoryId !== null ||
        selectedBrandName !== null ||
        searchQuery.trim().length > 0 ||
        activeTab !== 'all';

    return (
        <section id="products-section" className="container mx-auto px-4 py-10 md:py-12">
            {/* Header & Tabs */}
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-border/70 pb-5 lg:flex-row lg:items-end">
                <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                        <Sparkles className="size-3.5" />
                        <span>{tHome('products_eyebrow')}</span>
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                        {tHome('products_title')}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {tHome('products_subtitle')}
                    </p>
                </div>

                {/* Molla Filter Tabs */}
                <div
                    role="tablist"
                    aria-label={tHome('products_title')}
                    className="flex flex-wrap items-center gap-2"
                >
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.key;
                        return (
                            <button
                                key={tab.key}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => onTabChange(tab.key)}
                                className={cn(
                                    'rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm',
                                    isActive
                                        ? 'bg-primary text-primary-foreground shadow-sm'
                                        : 'border border-border/80 bg-card text-muted-foreground hover:border-primary/40 hover:text-primary'
                                )}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Active Filters Bar */}
            {(selectedCategory || selectedBrandName || searchQuery.trim()) && (
                <div className="mb-6 flex flex-wrap items-center gap-2">
                    {selectedCategory && (
                        <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1 text-xs">
                            <span>
                                {tHome('filter_active_category')}:{' '}
                                {isArabic
                                    ? selectedCategory.name_ar
                                    : selectedCategory.name_en || selectedCategory.name_ar}
                            </span>
                            <button
                                type="button"
                                onClick={onClearCategory}
                                aria-label={tHome('clear_filters')}
                                className="rounded-full hover:text-primary"
                            >
                                <X className="size-3.5" />
                            </button>
                        </Badge>
                    )}

                    {selectedBrandName && (
                        <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1 text-xs">
                            <span>
                                {tHome('filter_active_brand')}: {selectedBrandName}
                            </span>
                            <button
                                type="button"
                                onClick={onClearBrand}
                                aria-label={tHome('clear_filters')}
                                className="rounded-full hover:text-primary"
                            >
                                <X className="size-3.5" />
                            </button>
                        </Badge>
                    )}

                    {searchQuery.trim() && (
                        <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1 text-xs">
                            <span>
                                {tHome('filter_active_search')}: "{searchQuery.trim()}"
                            </span>
                            <button
                                type="button"
                                onClick={onClearSearch}
                                aria-label={tHome('clear_search')}
                                className="rounded-full hover:text-primary"
                            >
                                <X className="size-3.5" />
                            </button>
                        </Badge>
                    )}

                    <button
                        type="button"
                        onClick={onClearAllFilters}
                        className="text-xs font-semibold text-primary hover:underline"
                    >
                        {tHome('clear_filters')}
                    </button>
                </div>
            )}

            {/* Content Grid */}
            {isLoading ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, idx) => (
                        <div key={idx} className="space-y-3">
                            <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-4 w-1/3" />
                        </div>
                    ))}
                </div>
            ) : isError ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/30 p-10 text-center">
                    <p className="text-sm text-muted-foreground">{tHome('products_load_error')}</p>
                    {onRetry && (
                        <Button type="button" variant="outline" size="sm" onClick={onRetry} className="gap-2">
                            <RefreshCw className="size-4" />
                            <span>{tHome('retry')}</span>
                        </Button>
                    )}
                </div>
            ) : filteredProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
                    <p className="text-sm text-muted-foreground">{tHome('no_matching_products')}</p>
                    {hasFilters && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={onClearAllFilters}
                            className="rounded-full"
                        >
                            {tHome('clear_filters')}
                        </Button>
                    )}
                </div>
            ) : (
                <>
                    <div className="mb-4 text-xs text-muted-foreground">
                        {tHome('showing_results')}{' '}
                        <span className="font-bold text-foreground">
                            {filteredProducts.length}
                        </span>{' '}
                        {tHome('products_count_label')}
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {filteredProducts.map((product) => (
                            <StoreProductCard
                                key={product.id}
                                product={product}
                                isWishlisted={wishlistIds.includes(product.id)}
                                onToggleWishlist={onToggleWishlist}
                                onQuickView={onQuickView}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}
