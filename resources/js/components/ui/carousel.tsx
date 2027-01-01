import * as React from 'react';
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
    opts?: CarouselOptions;
    plugins?: CarouselPlugin;
    orientation?: 'horizontal' | 'vertical';
    setApi?: (api: CarouselApi) => void;
    ariaLabel?: string;
    slideAnnouncementPrefix?: string;
    slideAnnouncementOf?: string;
};

type CarouselContextProps = {
    carouselRef: ReturnType<typeof useEmblaCarousel>[0];
    api: ReturnType<typeof useEmblaCarousel>[1];
    scrollPrev: () => void;
    scrollNext: () => void;
    scrollTo: (index: number) => void;
    canScrollPrev: boolean;
    canScrollNext: boolean;
    selectedIndex: number;
    slideCount: number;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
    const context = React.useContext(CarouselContext);

    if (!context) {
        throw new Error('useCarousel must be used within a <Carousel />');
    }

    return context;
}

function Carousel({
    orientation = 'horizontal',
    opts,
    setApi,
    plugins,
    className,
    children,
    ariaLabel,
    slideAnnouncementPrefix = 'Slide',
    slideAnnouncementOf = 'of',
    ...props
}: React.ComponentProps<'div'> & CarouselProps) {
    const [carouselRef, api] = useEmblaCarousel(
        {
            ...opts,
            axis: orientation === 'horizontal' ? 'x' : 'y',
        },
        plugins
    );
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const [slideCount, setSlideCount] = React.useState(0);
    const [hasInteracted, setHasInteracted] = React.useState(false);

    const onSelect = React.useCallback((emblaApi: CarouselApi) => {
        if (!emblaApi) return;
        setCanScrollPrev(emblaApi.canScrollPrev());
        setCanScrollNext(emblaApi.canScrollNext());
        setSelectedIndex(emblaApi.selectedScrollSnap());
        setSlideCount(emblaApi.scrollSnapList().length);
    }, []);

    const scrollPrev = React.useCallback(() => {
        setHasInteracted(true);
        api?.scrollPrev();
    }, [api]);

    const scrollNext = React.useCallback(() => {
        setHasInteracted(true);
        api?.scrollNext();
    }, [api]);

    const scrollTo = React.useCallback(
        (index: number) => {
            setHasInteracted(true);
            api?.scrollTo(index);
        },
        [api]
    );

    const handleKeyDown = React.useCallback(
        (event: React.KeyboardEvent<HTMLDivElement>) => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                if (opts?.direction === 'rtl') {
                    scrollNext();
                } else {
                    scrollPrev();
                }
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                if (opts?.direction === 'rtl') {
                    scrollPrev();
                } else {
                    scrollNext();
                }
            }
        },
        [opts?.direction, scrollPrev, scrollNext]
    );

    React.useEffect(() => {
        if (!api || !setApi) return;
        setApi(api);
    }, [api, setApi]);

    React.useEffect(() => {
        if (!api) return;
        onSelect(api);
        api.on('reInit', onSelect);
        api.on('select', onSelect);

        return () => {
            api.off('reInit', onSelect);
            api.off('select', onSelect);
        };
    }, [api, onSelect]);

    return (
        <CarouselContext.Provider
            value={{
                carouselRef,
                api,
                opts,
                orientation:
                    orientation || (opts?.axis === 'y' ? 'vertical' : 'horizontal'),
                scrollPrev,
                scrollNext,
                scrollTo,
                canScrollPrev,
                canScrollNext,
                selectedIndex,
                slideCount,
            }}
        >
            <div
                onKeyDownCapture={handleKeyDown}
                className={cn('relative', className)}
                role="region"
                aria-roledescription="carousel"
                aria-label={ariaLabel}
                data-slot="carousel"
                {...props}
            >
                {children}
                <p className="sr-only" role="status" aria-live="polite">
                    {hasInteracted && slideCount > 0
                        ? `${slideAnnouncementPrefix} ${selectedIndex + 1} ${slideAnnouncementOf} ${slideCount}`
                        : ''}
                </p>
            </div>
        </CarouselContext.Provider>
    );
}

function CarouselContent({ className, ...props }: React.ComponentProps<'div'>) {
    const { carouselRef, orientation } = useCarousel();

    return (
        <div
            ref={carouselRef}
            className={cn(
                'overflow-hidden touch-pan-y',
                orientation === 'horizontal' ? 'overscroll-x-contain' : 'overscroll-y-contain'
            )}
            data-slot="carousel-content"
        >
            <div
                className={cn(
                    'flex',
                    orientation === 'horizontal' ? '-ms-4' : '-mt-4 flex-col',
                    className
                )}
                {...props}
            />
        </div>
    );
}

function CarouselItem({ className, ...props }: React.ComponentProps<'div'>) {
    const { orientation } = useCarousel();

    return (
        <div
            role="group"
            aria-roledescription="slide"
            data-slot="carousel-item"
            className={cn(
                'min-w-0 shrink-0 grow-0 basis-full',
                orientation === 'horizontal' ? 'ps-4' : 'pt-4',
                className
            )}
            {...props}
        />
    );
}

function CarouselPrevious({
    className,
    variant = 'outline',
    size = 'icon',
    ariaLabel = 'Previous slide',
    ...props
}: React.ComponentProps<typeof Button> & { ariaLabel?: string }) {
    const { orientation, opts, scrollPrev, canScrollPrev } = useCarousel();
    const isRtl = opts?.direction === 'rtl';

    return (
        <Button
            type="button"
            data-slot="carousel-previous"
            variant={variant}
            size={size}
            className={cn(
                'absolute size-9 touch-manipulation rounded-full',
                orientation === 'horizontal'
                    ? 'top-1/2 start-4 -translate-y-1/2'
                    : '-top-12 left-1/2 -translate-x-1/2 rotate-90',
                className
            )}
            disabled={!canScrollPrev}
            onClick={scrollPrev}
            aria-label={ariaLabel}
            {...props}
        >
            {isRtl ? <ArrowRight className="size-4" /> : <ArrowLeft className="size-4" />}
            <span className="sr-only">{ariaLabel}</span>
        </Button>
    );
}

function CarouselNext({
    className,
    variant = 'outline',
    size = 'icon',
    ariaLabel = 'Next slide',
    ...props
}: React.ComponentProps<typeof Button> & { ariaLabel?: string }) {
    const { orientation, opts, scrollNext, canScrollNext } = useCarousel();
    const isRtl = opts?.direction === 'rtl';

    return (
        <Button
            type="button"
            data-slot="carousel-next"
            variant={variant}
            size={size}
            className={cn(
                'absolute size-9 touch-manipulation rounded-full',
                orientation === 'horizontal'
                    ? 'top-1/2 end-4 -translate-y-1/2'
                    : '-bottom-12 left-1/2 -translate-x-1/2 rotate-90',
                className
            )}
            disabled={!canScrollNext}
            onClick={scrollNext}
            aria-label={ariaLabel}
            {...props}
        >
            {isRtl ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
            <span className="sr-only">{ariaLabel}</span>
        </Button>
    );
}

function CarouselDots({
    className,
    labelPrefix = 'Go to slide',
    navLabel = 'Choose a slide',
}: {
    className?: string;
    labelPrefix?: string;
    navLabel?: string;
}) {
    const { selectedIndex, slideCount, scrollTo } = useCarousel();

    if (slideCount <= 1) return null;

    return (
        <nav
            aria-label={navLabel}
            className={cn('flex items-center justify-center gap-1.5', className)}
        >
            {Array.from({ length: slideCount }).map((_, index) => {
                const isActive = index === selectedIndex;
                return (
                    <button
                        key={index}
                        type="button"
                        onClick={() => scrollTo(index)}
                        aria-label={`${labelPrefix} ${index + 1}`}
                        aria-current={isActive ? 'true' : undefined}
                        className="group inline-flex min-h-6 min-w-6 touch-manipulation items-center justify-center rounded-full p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        <span
                            className={cn(
                                'block h-2 rounded-full transition-all duration-300',
                                isActive
                                    ? 'w-7 bg-primary ring-2 ring-primary/30'
                                    : 'w-2 bg-white/60 group-hover:bg-white'
                            )}
                        />
                    </button>
                );
            })}
        </nav>
    );
}

export {
    type CarouselApi,
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
    CarouselDots,
    useCarousel,
};
