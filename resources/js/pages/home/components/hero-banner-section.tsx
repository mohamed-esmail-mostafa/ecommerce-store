import React from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselDots,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { Banner } from '@/types/banner';

interface HeroBannerSectionProps {
    banners?: Banner[];
    isLoading?: boolean;
    isError?: boolean;
    onRetry?: () => void;
}

export default function HeroBannerSection({
    banners = [],
    isLoading = false,
    isError = false,
    onRetry,
}: HeroBannerSectionProps) {
    const { tHome, isArabic } = useTranslations();
    const [api, setApi] = React.useState<CarouselApi>();
    const [isPaused, setIsPaused] = React.useState(false);

    const sliderBanners = React.useMemo(() => {
        const active = banners.filter((b) => Boolean(b.is_active));
        const sliders = active.filter((b) => b.type === 'slider');
        return sliders.length > 0 ? sliders : active;
    }, [banners]);

    React.useEffect(() => {
        if (!api || sliderBanners.length <= 1 || isPaused) return;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) return;

        const timer = window.setInterval(() => {
            api.scrollNext();
        }, 5500);

        return () => window.clearInterval(timer);
    }, [api, sliderBanners.length, isPaused]);

    if (isLoading) {
        return (
            <section className="container mx-auto px-4 pt-4 pb-6">
                <Skeleton className="h-[340px] w-full rounded-2xl sm:h-[420px] lg:h-[520px]" />
            </section>
        );
    }

    if (isError) {
        return (
            <section className="container mx-auto px-4 pt-4 pb-6">
                <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-center">
                    <p className="text-sm text-muted-foreground">{tHome('banner_load_error')}</p>
                    {onRetry && (
                        <Button type="button" variant="outline" size="sm" onClick={onRetry} className="gap-2">
                            <RefreshCw className="size-4" />
                            <span>{tHome('retry')}</span>
                        </Button>
                    )}
                </div>
            </section>
        );
    }

    if (sliderBanners.length === 0) {
        return null;
    }

    return (
        <section className="container mx-auto px-4 pt-4 pb-6">
            <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={() => setIsPaused(false)}
                className="overflow-hidden rounded-2xl border border-border/60 bg-muted shadow-sm"
            >
                <Carousel
                    setApi={setApi}
                    opts={{
                        loop: sliderBanners.length > 1,
                        direction: isArabic ? 'rtl' : 'ltr',
                    }}
                    ariaLabel={tHome('hero_carousel_label')}
                    slideAnnouncementPrefix={tHome('slide')}
                    slideAnnouncementOf={tHome('of')}
                >
                    <CarouselContent>
                        {sliderBanners.map((banner, index) => {
                            const isFirst = index === 0;
                            const ctaHref = banner.link || '#products-section';
                            const isExternal = ctaHref.startsWith('http');

                            return (
                                <CarouselItem
                                    key={banner.id}
                                    aria-label={`${index + 1} ${tHome('of')} ${sliderBanners.length}`}
                                >
                                    <div className="relative h-[360px] w-full overflow-hidden sm:h-[440px] lg:h-[520px]">
                                        <picture>
                                            {banner.mobile_image && (
                                                <source
                                                    media="(max-width: 767px)"
                                                    srcSet={banner.mobile_image}
                                                />
                                            )}
                                            <img
                                                src={banner.image || banner.mobile_image || ''}
                                                alt={banner.title || tHome('hero_badge')}
                                                fetchPriority={isFirst ? 'high' : 'low'}
                                                loading={isFirst ? undefined : 'lazy'}
                                                className="h-full w-full object-cover object-center"
                                            />
                                        </picture>

                                        {/* Gradient Scrim */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15 rtl:bg-gradient-to-l" />

                                        {/* Slide Content */}
                                        <div className="absolute inset-0 flex items-center">
                                            <div className="w-full px-6 sm:px-12 lg:px-16">
                                                <div className="max-w-xl space-y-3 sm:space-y-4">
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold tracking-wide text-primary-foreground shadow-sm">
                                                        <Sparkles className="size-3.5" />
                                                        <span>{tHome('hero_badge')}</span>
                                                    </span>

                                                    {banner.title && (
                                                        <h1 className="text-[clamp(1.65rem,1.2rem+2vw,3.1rem)] font-black leading-[1.15] tracking-tight text-white drop-shadow-sm">
                                                            {banner.title}
                                                        </h1>
                                                    )}

                                                    {banner.description && (
                                                        <p className="max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
                                                            {banner.description}
                                                        </p>
                                                    )}

                                                    <div className="pt-1">
                                                        {isExternal ? (
                                                            <a
                                                                href={ctaHref}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                <Button
                                                                    size="lg"
                                                                    className="h-11 gap-2 rounded-full px-6 text-sm font-bold shadow-lg"
                                                                >
                                                                    <span>
                                                                        {banner.button_text ||
                                                                            tHome('hero_default_cta')}
                                                                    </span>
                                                                    <ArrowRight className="size-4 rtl:rotate-180" />
                                                                </Button>
                                                            </a>
                                                        ) : (
                                                            <Link href={ctaHref}>
                                                                <Button
                                                                    size="lg"
                                                                    className="h-11 gap-2 rounded-full px-6 text-sm font-bold shadow-lg"
                                                                >
                                                                    <span>
                                                                        {banner.button_text ||
                                                                            tHome('hero_default_cta')}
                                                                    </span>
                                                                    <ArrowRight className="size-4 rtl:rotate-180" />
                                                                </Button>
                                                            </Link>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CarouselItem>
                            );
                        })}
                    </CarouselContent>

                    {sliderBanners.length > 1 && (
                        <>
                            <CarouselPrevious
                                ariaLabel={tHome('previous_slide')}
                                className="hidden border-white/25 bg-black/40 text-white backdrop-blur-sm hover:border-primary hover:bg-primary hover:text-primary-foreground sm:inline-flex"
                            />
                            <CarouselNext
                                ariaLabel={tHome('next_slide')}
                                className="hidden border-white/25 bg-black/40 text-white backdrop-blur-sm hover:border-primary hover:bg-primary hover:text-primary-foreground sm:inline-flex"
                            />
                            <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center">
                                <CarouselDots
                                    labelPrefix={tHome('go_to_slide')}
                                    navLabel={tHome('choose_slide')}
                                />
                            </div>
                        </>
                    )}
                </Carousel>
            </div>
        </section>
    );
}
