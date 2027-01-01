import React from 'react';
import { Folder, FolderTree, RefreshCw, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { Category } from '@/types/category';

interface CategoriesSectionProps {
    categories?: Category[];
    isLoading?: boolean;
    isError?: boolean;
    onRetry?: () => void;
    selectedCategoryId: number | null;
    onSelectCategory: (categoryId: number | null) => void;
}

export default function CategoriesSection({
    categories = [],
    isLoading = false,
    isError = false,
    onRetry,
    selectedCategoryId,
    onSelectCategory,
}: CategoriesSectionProps) {
    const { tHome, isArabic } = useTranslations();

    const activeCategories = React.useMemo(
        () => categories.filter((c) => Boolean(c.is_active)),
        [categories]
    );

    const getCategoryName = (cat: { name_ar: string; name_en?: string | null }) =>
        isArabic ? cat.name_ar : cat.name_en || cat.name_ar;

    const handleSelect = (categoryId: number | null) => {
        onSelectCategory(categoryId);
        const el = document.getElementById('products-section');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="categories-section" className="container mx-auto px-4 py-10 md:py-12">
            <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                        <Sparkles className="size-3.5" />
                        <span>{tHome('categories_eyebrow')}</span>
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                        {tHome('categories_title')}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {tHome('categories_subtitle')}
                    </p>
                </div>

                {selectedCategoryId !== null && (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleSelect(null)}
                        className="rounded-full text-xs"
                    >
                        {tHome('all_categories')}
                    </Button>
                )}
            </div>

            {isLoading ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {Array.from({ length: 6 }).map((_, idx) => (
                        <Skeleton key={idx} className="h-36 rounded-2xl" />
                    ))}
                </div>
            ) : isError ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center">
                    <p className="text-sm text-muted-foreground">{tHome('categories_load_error')}</p>
                    {onRetry && (
                        <Button type="button" variant="outline" size="sm" onClick={onRetry} className="gap-2">
                            <RefreshCw className="size-4" />
                            <span>{tHome('retry')}</span>
                        </Button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {activeCategories.map((category) => {
                        const isSelected = selectedCategoryId === category.id;
                        const isSub = category.parent_id !== null;

                        return (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() =>
                                    handleSelect(isSelected ? null : category.id)
                                }
                                className={cn(
                                    'group relative flex flex-col items-center justify-between gap-3 overflow-hidden rounded-2xl border p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
                                    isSelected
                                        ? 'border-primary bg-primary text-primary-foreground shadow-md'
                                        : 'border-border/70 bg-card text-foreground hover:border-primary/50'
                                )}
                            >
                                <div
                                    className={cn(
                                        'flex size-16 items-center justify-center overflow-hidden rounded-2xl transition-transform duration-300 group-hover:scale-105',
                                        isSelected
                                            ? 'bg-primary-foreground/15 text-primary-foreground'
                                            : 'bg-primary/10 text-primary'
                                    )}
                                >
                                    {category.image ? (
                                        <img
                                            src={category.image}
                                            alt={getCategoryName(category)}
                                            loading="lazy"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : isSub ? (
                                        <FolderTree className="size-7" />
                                    ) : (
                                        <Folder className="size-7" />
                                    )}
                                </div>

                                <div className="w-full space-y-1">
                                    <h3 className="line-clamp-1 text-sm font-bold">
                                        {getCategoryName(category)}
                                    </h3>
                                    {category.parent && (
                                        <Badge
                                            variant={isSelected ? 'secondary' : 'outline'}
                                            className="max-w-full truncate text-[10px] font-medium"
                                        >
                                            {getCategoryName(category.parent)}
                                        </Badge>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
