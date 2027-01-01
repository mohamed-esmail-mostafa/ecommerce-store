import React from 'react';
import { Head } from '@inertiajs/react';
import { toast } from 'sonner';
import ProductQuickViewDialog from '@/components/store/product-quick-view-dialog';
import StoreBottomNav from '@/components/store/store-bottom-nav';
import StoreFooter from '@/components/store/store-footer';
import StoreHeader, { ProductTabKey } from '@/components/store/store-header';
import useBanners from '@/hooks/banners/use-banners';
import useCategories from '@/hooks/categories/use-categories';
import useProucts from '@/hooks/products/use-proucts';
import useTranslations from '@/hooks/use-translations';
import { Banner } from '@/types/banner';
import { Category } from '@/types/category';
import { Product } from '@/types/product';

import BrandsSection from './components/brands-section';
import CategoriesSection from './components/categories-section';
import HeroBannerSection from './components/hero-banner-section';
import NewsletterSection from './components/newsletter-section';
import ProductsSection from './components/products-section';
import PromoBannersSection from './components/promo-banners-section';
import ServiceFeaturesSection from './components/service-features-section';

export default function HomePage() {
    const { tHome, isArabic } = useTranslations();

    const { banners, bannersIsError, bannersIsLoading, bannersRefetch } = useBanners();
    const { categories, categoriesIsLoading, categoriesIsError, categoriesRefetch } =
        useCategories();
    const { products, productsIsLoading, productsIsError, productsRefetch } = useProucts();

    const [activeTab, setActiveTab] = React.useState<ProductTabKey>('all');
    const [selectedCategoryId, setSelectedCategoryId] = React.useState<number | null>(null);
    const [selectedBrandName, setSelectedBrandName] = React.useState<string | null>(null);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [wishlistIds, setWishlistIds] = React.useState<number[]>([]);
    const [quickViewProduct, setQuickViewProduct] = React.useState<Product | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const searchInputRef = React.useRef<HTMLInputElement | null>(null);

    const bannerList: Banner[] = React.useMemo(
        () => (Array.isArray(banners) ? banners : []),
        [banners]
    );

    const categoryList: Category[] = React.useMemo(
        () => (Array.isArray(categories) ? categories : []),
        [categories]
    );

    const productList: Product[] = React.useMemo(() => {
        if (Array.isArray(products)) return products;
        if (products && Array.isArray(products.data)) return products.data;
        return [];
    }, [products]);

    const handleToggleWishlist = (product: Product) => {
        setWishlistIds((prev) => {
            const exists = prev.includes(product.id);
            if (exists) {
                toast.info(tHome('removed_from_wishlist'));
                return prev.filter((id) => id !== product.id);
            }
            toast.success(tHome('added_to_wishlist'));
            return [...prev, product.id];
        });
    };

    const handleClearAllFilters = () => {
        setActiveTab('all');
        setSelectedCategoryId(null);
        setSelectedBrandName(null);
        setSearchQuery('');
    };

    const handleOpenMobileSearch = () => {
        if (window.innerWidth < 768) {
            setMobileMenuOpen(true);
            return;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.setTimeout(() => {
            searchInputRef.current?.focus();
        }, 250);
    };

    return (
        <div
            dir={isArabic ? 'rtl' : 'ltr'}
            className="flex min-h-screen flex-col bg-background pb-16 text-foreground md:pb-0"
        >
            <Head title={tHome('store_name')} />

            {/* Responsive Header with Navigation Menu */}
            <StoreHeader
                categories={categoryList}
                selectedCategoryId={selectedCategoryId}
                onSelectCategory={setSelectedCategoryId}
                onSelectProductTab={setActiveTab}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                wishlistCount={wishlistIds.length}
                mobileMenuOpen={mobileMenuOpen}
                onMobileMenuOpenChange={setMobileMenuOpen}
                searchInputRef={searchInputRef}
            />

            {/* Main Storefront Sections */}
            <main className="flex-1">
                <HeroBannerSection
                    banners={bannerList}
                    isLoading={bannersIsLoading}
                    isError={bannersIsError}
                    onRetry={() => void bannersRefetch()}
                />

                <ServiceFeaturesSection />

                <CategoriesSection
                    categories={categoryList}
                    isLoading={categoriesIsLoading}
                    isError={categoriesIsError}
                    onRetry={() => void categoriesRefetch()}
                    selectedCategoryId={selectedCategoryId}
                    onSelectCategory={setSelectedCategoryId}
                />

                <PromoBannersSection banners={bannerList} />

                <ProductsSection
                    products={productList}
                    categories={categoryList}
                    isLoading={productsIsLoading}
                    isError={productsIsError}
                    onRetry={() => void productsRefetch()}
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    selectedCategoryId={selectedCategoryId}
                    onClearCategory={() => setSelectedCategoryId(null)}
                    selectedBrandName={selectedBrandName}
                    onClearBrand={() => setSelectedBrandName(null)}
                    searchQuery={searchQuery}
                    onClearSearch={() => setSearchQuery('')}
                    onClearAllFilters={handleClearAllFilters}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={handleToggleWishlist}
                    onQuickView={(product) => setQuickViewProduct(product)}
                />

                <BrandsSection
                    products={productList}
                    selectedBrandName={selectedBrandName}
                    onSelectBrand={setSelectedBrandName}
                />

                <NewsletterSection />
            </main>

            {/* Footer */}
            <StoreFooter />

            {/* Mobile Bottom Navigation */}
            <StoreBottomNav
                onOpenCategories={() => setMobileMenuOpen(true)}
                onOpenSearch={handleOpenMobileSearch}
            />

            {/* Product Quick View Modal */}
            <ProductQuickViewDialog
                product={quickViewProduct}
                open={Boolean(quickViewProduct)}
                onOpenChange={(open) => {
                    if (!open) setQuickViewProduct(null);
                }}
                isWishlisted={
                    quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
                }
                onToggleWishlist={handleToggleWishlist}
            />
        </div>
    );
}
