import React from 'react';
import { router } from '@inertiajs/react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import NoImage from '@/components/no-image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { Product } from '@/types/product';

interface StoreProductCardProps {
    product: Product;
    isWishlisted?: boolean;
    onToggleWishlist?: (product: Product) => void;
    onQuickView?: (product: Product) => void;
}

export default function StoreProductCard({
    product,
    isWishlisted = false,
    onToggleWishlist,
    onQuickView,
}: StoreProductCardProps) {
    const { tHome, isArabic } = useTranslations();
    const [isAdding, setIsAdding] = React.useState(false);

    const firstImage =
        typeof product.images?.[0] === 'object' && product.images[0]
            ? product.images[0].image
            : typeof product.images?.[0] === 'string'
              ? product.images[0]
              : null;

    const priceNum = Number(product.price) || 0;
    const salePriceNum =
        product.sale_price !== null && product.sale_price !== undefined
            ? Number(product.sale_price)
            : null;
    const hasDiscount = salePriceNum !== null && salePriceNum < priceNum;
    const discountPercent = hasDiscount
        ? Math.round(((priceNum - salePriceNum) / priceNum) * 100)
        : 0;
    const isOutOfStock = product.stock <= 0;

    const categoryName = product.category
        ? isArabic
            ? product.category.name_ar
            : product.category.name_en || product.category.name_ar
        : null;

    const brandName =
        product.brand_model?.name || product.brandModel?.name || product.brand;

    const handleAddToCart = () => {
        if (isOutOfStock || isAdding) return;

        setIsAdding(true);
        router.post(
            '/add/cart/product',
            {
                product_id: product.id,
                quantity: 1,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(tHome('added_to_cart'));
                },
                onError: () => {
                    toast.error(tHome('add_to_cart_error'));
                },
                onFinish: () => setIsAdding(false),
            }
        );
    };

    return (
        <Card className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-card p-0 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg">
            {/* Image & Quick Actions */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/40">
                {firstImage ? (
                    <img
                        src={firstImage}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <NoImage />
                )}

                {/* Top Badges */}
                <div className="pointer-events-none absolute top-3 start-3 z-10 flex flex-col items-start gap-1.5">
                    {hasDiscount && discountPercent > 0 && (
                        <Badge
                            variant="destructive"
                            className="rounded-md px-2 py-0.5 text-[11px] font-bold shadow-xs"
                        >
                            -{discountPercent}%
                        </Badge>
                    )}
                    {product.is_featured && (
                        <Badge className="rounded-md bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground shadow-xs">
                            {tHome('badge_featured')}
                        </Badge>
                    )}
                    {product.is_popular && !product.is_featured && (
                        <Badge
                            variant="secondary"
                            className="rounded-md bg-amber-500 px-2 py-0.5 text-[11px] font-semibold text-white shadow-xs"
                        >
                            {tHome('badge_popular')}
                        </Badge>
                    )}
                </div>

                {/* Top-End Action Icons */}
                <div className="absolute top-3 end-3 z-10 flex flex-col gap-1.5">
                    <button
                        type="button"
                        onClick={() => onToggleWishlist?.(product)}
                        aria-label={tHome('add_to_wishlist')}
                        className={cn(
                            'inline-flex size-8 items-center justify-center rounded-full border border-border/60 bg-background/90 shadow-xs backdrop-blur-sm transition-colors hover:border-primary hover:text-primary',
                            isWishlisted && 'border-red-200 bg-red-50 text-red-500'
                        )}
                    >
                        <Heart className={cn('size-4', isWishlisted && 'fill-current')} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onQuickView?.(product)}
                        aria-label={tHome('quick_view')}
                        className="inline-flex size-8 items-center justify-center rounded-full border border-border/60 bg-background/90 text-foreground shadow-xs backdrop-blur-sm transition-colors hover:border-primary hover:text-primary"
                    >
                        <Eye className="size-4" />
                    </button>
                </div>

                {/* Out of Stock Overlay */}
                {isOutOfStock && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-[1px]">
                        <span className="rounded-full bg-background/95 px-3 py-1 text-xs font-bold text-foreground shadow">
                            {tHome('badge_out_of_stock')}
                        </span>
                    </div>
                )}

                {/* Molla-style Add to Cart Action Bar */}
                {!isOutOfStock && (
                    <div className="absolute inset-x-3 bottom-3 z-10 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
                        <Button
                            type="button"
                            size="sm"
                            disabled={isAdding}
                            onClick={handleAddToCart}
                            className="h-9 w-full gap-1.5 rounded-xl text-xs font-bold shadow-md"
                        >
                            <ShoppingBag className="size-3.5" />
                            <span>
                                {isAdding ? tHome('adding_to_cart') : tHome('add_to_cart')}
                            </span>
                        </Button>
                    </div>
                )}
            </div>

            {/* Product Info */}
            <CardContent className="flex flex-1 flex-col justify-between gap-2.5 p-3.5 sm:p-4">
                <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        {categoryName && (
                            <span className="truncate font-medium text-primary/80">
                                {categoryName}
                            </span>
                        )}
                        {brandName && (
                            <span className="truncate text-[10px] font-semibold uppercase tracking-wide">
                                {brandName}
                            </span>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => onQuickView?.(product)}
                        className="line-clamp-2 text-start text-sm font-bold leading-snug text-foreground transition-colors hover:text-primary"
                    >
                        {product.title}
                    </button>
                </div>

                {/* Pricing & Stock Footer */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border/50 pt-2.5">
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-primary">
                            {(hasDiscount && salePriceNum !== null
                                ? salePriceNum
                                : priceNum
                            ).toLocaleString()}{' '}
                            <span className="text-xs font-semibold">{tHome('currency')}</span>
                        </span>
                        {hasDiscount && (
                            <span className="text-xs text-muted-foreground line-through">
                                {priceNum.toLocaleString()}
                            </span>
                        )}
                    </div>

                    {!isOutOfStock && (
                        <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                            {product.stock} {tHome('left_in_stock')}
                        </span>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
