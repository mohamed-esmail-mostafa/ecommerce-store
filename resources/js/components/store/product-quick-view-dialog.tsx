import React from 'react';
import { router } from '@inertiajs/react';
import { Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import NoImage from '@/components/no-image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { Product } from '@/types/product';

interface ProductQuickViewDialogProps {
    product: Product | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    isWishlisted?: boolean;
    onToggleWishlist?: (product: Product) => void;
}

export default function ProductQuickViewDialog({
    product,
    open,
    onOpenChange,
    isWishlisted = false,
    onToggleWishlist,
}: ProductQuickViewDialogProps) {
    const { tHome, isArabic } = useTranslations();
    const [quantity, setQuantity] = React.useState(1);
    const [isAdding, setIsAdding] = React.useState(false);

    React.useEffect(() => {
        setQuantity(1);
    }, [product?.id]);

    if (!product) return null;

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
                quantity,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(tHome('added_to_cart'));
                    onOpenChange(false);
                },
                onError: () => {
                    toast.error(tHome('add_to_cart_error'));
                },
                onFinish: () => setIsAdding(false),
            }
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl overflow-hidden p-0">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Product Image */}
                    <div className="relative aspect-square bg-muted/40">
                        {firstImage ? (
                            <img
                                src={firstImage}
                                alt={product.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <NoImage />
                        )}

                        {hasDiscount && discountPercent > 0 && (
                            <Badge
                                variant="destructive"
                                className="absolute top-4 start-4 rounded-md px-2.5 py-1 text-xs font-bold"
                            >
                                -{discountPercent}%
                            </Badge>
                        )}
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col justify-between p-6">
                        <div className="space-y-4">
                            <DialogHeader className="space-y-2 text-start">
                                <div className="flex flex-wrap items-center gap-2">
                                    {categoryName && (
                                        <Badge variant="outline" className="text-xs text-primary">
                                            {categoryName}
                                        </Badge>
                                    )}
                                    <Badge
                                        variant={isOutOfStock ? 'destructive' : 'secondary'}
                                        className="text-xs"
                                    >
                                        {isOutOfStock
                                            ? tHome('badge_out_of_stock')
                                            : `${tHome('in_stock')} (${product.stock})`}
                                    </Badge>
                                </div>
                                <DialogTitle className="text-xl font-extrabold leading-snug">
                                    {product.title}
                                </DialogTitle>
                                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                                    {product.long_description || product.description}
                                </DialogDescription>
                            </DialogHeader>

                            {/* Price */}
                            <div className="flex items-baseline gap-3">
                                <span className="text-2xl font-black text-primary">
                                    {(hasDiscount && salePriceNum !== null
                                        ? salePriceNum
                                        : priceNum
                                    ).toLocaleString()}{' '}
                                    <span className="text-sm font-bold">{tHome('currency')}</span>
                                </span>
                                {hasDiscount && (
                                    <span className="text-base text-muted-foreground line-through">
                                        {priceNum.toLocaleString()} {tHome('currency')}
                                    </span>
                                )}
                            </div>

                            {/* Metadata */}
                            <div className="space-y-1.5 rounded-xl bg-muted/40 p-3 text-xs">
                                {brandName && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">
                                            {tHome('brand_label')}:
                                        </span>
                                        <span className="font-semibold text-foreground">
                                            {brandName}
                                        </span>
                                    </div>
                                )}
                                {product.sku && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">
                                            {tHome('sku_label')}:
                                        </span>
                                        <span className="font-mono font-semibold text-foreground">
                                            {product.sku}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quantity & Actions */}
                        <div className="mt-6 space-y-3 border-t border-border/60 pt-4">
                            <div className="flex items-center justify-between gap-4">
                                <span className="text-xs font-semibold text-muted-foreground">
                                    {tHome('quantity_label')}
                                </span>
                                <div className="inline-flex items-center rounded-xl border border-border bg-background">
                                    <button
                                        type="button"
                                        disabled={quantity <= 1 || isOutOfStock}
                                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                        aria-label="-"
                                        className="flex size-9 items-center justify-center text-foreground hover:bg-muted disabled:opacity-40"
                                    >
                                        <Minus className="size-3.5" />
                                    </button>
                                    <span className="w-10 text-center text-sm font-bold">
                                        {quantity}
                                    </span>
                                    <button
                                        type="button"
                                        disabled={quantity >= product.stock || isOutOfStock}
                                        onClick={() =>
                                            setQuantity((q) => Math.min(product.stock, q + 1))
                                        }
                                        aria-label="+"
                                        className="flex size-9 items-center justify-center text-foreground hover:bg-muted disabled:opacity-40"
                                    >
                                        <Plus className="size-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button
                                    type="button"
                                    disabled={isOutOfStock || isAdding}
                                    onClick={handleAddToCart}
                                    className="h-11 flex-1 gap-2 rounded-xl font-bold"
                                >
                                    <ShoppingBag className="size-4" />
                                    <span>
                                        {isAdding
                                            ? tHome('adding_to_cart')
                                            : tHome('add_to_cart')}
                                    </span>
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    onClick={() => onToggleWishlist?.(product)}
                                    aria-label={tHome('add_to_wishlist')}
                                    className={cn(
                                        'size-11 rounded-xl',
                                        isWishlisted && 'border-red-300 bg-red-50 text-red-500'
                                    )}
                                >
                                    <Heart
                                        className={cn('size-4.5', isWishlisted && 'fill-current')}
                                    />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
