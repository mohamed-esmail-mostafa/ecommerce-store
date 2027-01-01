import React from 'react';
import { Award } from 'lucide-react';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { Product } from '@/types/product';

interface BrandEntry {
    name: string;
    logo?: string | null;
}

interface BrandsSectionProps {
    products: Product[];
    selectedBrandName: string | null;
    onSelectBrand: (brandName: string | null) => void;
}

export default function BrandsSection({
    products,
    selectedBrandName,
    onSelectBrand,
}: BrandsSectionProps) {
    const { tHome } = useTranslations();

    const brands = React.useMemo(() => {
        const map = new Map<string, BrandEntry>();

        for (const p of products) {
            const model = p.brand_model || p.brandModel;
            const name = model?.name || p.brand;
            if (!name) continue;

            if (!map.has(name)) {
                map.set(name, {
                    name,
                    logo: model?.logo ?? null,
                });
            }
        }

        return Array.from(map.values());
    }, [products]);

    if (brands.length === 0) {
        return null;
    }

    const handleBrandClick = (name: string) => {
        onSelectBrand(selectedBrandName === name ? null : name);
        const el = document.getElementById('products-section');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="brands-section" className="container mx-auto px-4 py-10">
            <div className="mb-6 flex flex-col gap-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                    <Award className="size-3.5" />
                    <span>{tHome('brands_eyebrow')}</span>
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                    {tHome('brands_title')}
                </h2>
                <p className="text-sm text-muted-foreground">{tHome('brands_subtitle')}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {brands.map((brand) => {
                    const isSelected = selectedBrandName === brand.name;
                    return (
                        <button
                            key={brand.name}
                            type="button"
                            onClick={() => handleBrandClick(brand.name)}
                            className={cn(
                                'flex items-center gap-3 rounded-xl border p-3.5 text-start transition-all hover:shadow-sm',
                                isSelected
                                    ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                                    : 'border-border/70 bg-card text-foreground hover:border-primary/50'
                            )}
                        >
                            {brand.logo ? (
                                <img
                                    src={brand.logo}
                                    alt={brand.name}
                                    loading="lazy"
                                    className="size-9 shrink-0 rounded-lg bg-white object-contain p-1"
                                />
                            ) : (
                                <span
                                    className={cn(
                                        'flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-black',
                                        isSelected
                                            ? 'bg-primary-foreground/20 text-primary-foreground'
                                            : 'bg-primary/10 text-primary'
                                    )}
                                >
                                    {brand.name.charAt(0).toUpperCase()}
                                </span>
                            )}
                            <span className="line-clamp-2 text-xs font-bold leading-snug">
                                {brand.name}
                            </span>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}
