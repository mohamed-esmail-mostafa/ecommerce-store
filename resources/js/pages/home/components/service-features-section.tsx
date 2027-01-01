import { Headphones, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import useTranslations from '@/hooks/use-translations';

export default function ServiceFeaturesSection() {
    const { tHome } = useTranslations();

    const features = [
        {
            icon: Truck,
            title: tHome('feature_shipping_title'),
            description: tHome('feature_shipping_desc'),
        },
        {
            icon: ShieldCheck,
            title: tHome('feature_authentic_title'),
            description: tHome('feature_authentic_desc'),
        },
        {
            icon: RotateCcw,
            title: tHome('feature_returns_title'),
            description: tHome('feature_returns_desc'),
        },
        {
            icon: Headphones,
            title: tHome('feature_support_title'),
            description: tHome('feature_support_desc'),
        },
    ];

    return (
        <section id="features-section" className="container mx-auto px-4 py-4">
            <div className="grid grid-cols-1 divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-xs sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x rtl:lg:divide-x-reverse">
                {features.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={idx}
                            className="flex items-center gap-4 p-5 transition-colors hover:bg-muted/30"
                        >
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Icon className="size-6" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-sm font-bold text-foreground">
                                    {item.title}
                                </h2>
                                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
