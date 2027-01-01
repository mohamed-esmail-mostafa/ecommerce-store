import React from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import { Banner } from '@/types/banner';

interface PromoBannersSectionProps {
    banners?: Banner[];
}

export default function PromoBannersSection({ banners = [] }: PromoBannersSectionProps) {
    const { tHome } = useTranslations();

    const promoBanners = React.useMemo(() => {
        const active = banners.filter((b) => Boolean(b.is_active));
        const sectionBanners = active.filter((b) => b.type === 'section');
        if (sectionBanners.length > 0) {
            return sectionBanners.slice(0, 2);
        }
        // Fallback: highlight 2 secondary banners in Molla 2-column promo layout
        return active.length > 2 ? active.slice(1, 3) : [];
    }, [banners]);

    if (promoBanners.length === 0) {
        return null;
    }

    return (
        <section className="container mx-auto px-4 py-4">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {promoBanners.map((banner) => {
                    const href = banner.link || '#products-section';
                    const isExternal = href.startsWith('http');

                    return (
                        <div
                            key={banner.id}
                            className="group relative h-60 overflow-hidden rounded-2xl border border-border/70 bg-muted shadow-xs sm:h-68"
                        >
                            <img
                                src={banner.image || banner.mobile_image || ''}
                                alt={banner.title || tHome('promo_title')}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent rtl:bg-gradient-to-l" />

                            <div className="absolute inset-0 flex items-center p-6 sm:p-8">
                                <div className="max-w-sm space-y-2.5">
                                    <span className="inline-block rounded-full bg-primary/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                                        {tHome('promo_eyebrow')}
                                    </span>
                                    {banner.title && (
                                        <h3 className="line-clamp-2 text-xl font-extrabold leading-tight text-white sm:text-2xl">
                                            {banner.title}
                                        </h3>
                                    )}
                                    {banner.description && (
                                        <p className="line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                                            {banner.description}
                                        </p>
                                    )}
                                    <div className="pt-1">
                                        {isExternal ? (
                                            <a href={href} target="_blank" rel="noopener noreferrer">
                                                <Button
                                                    size="sm"
                                                    variant="secondary"
                                                    className="gap-1.5 rounded-full font-bold hover:bg-primary hover:text-primary-foreground"
                                                >
                                                    <span>
                                                        {banner.button_text || tHome('promo_shop_now')}
                                                    </span>
                                                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                                                </Button>
                                            </a>
                                        ) : (
                                            <Link href={href}>
                                                <Button
                                                    size="sm"
                                                    variant="secondary"
                                                    className="gap-1.5 rounded-full font-bold hover:bg-primary hover:text-primary-foreground"
                                                >
                                                    <span>
                                                        {banner.button_text || tHome('promo_shop_now')}
                                                    </span>
                                                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                                                </Button>
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
