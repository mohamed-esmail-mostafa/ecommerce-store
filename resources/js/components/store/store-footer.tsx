import { Link } from '@inertiajs/react';
import { Phone, ShieldCheck } from 'lucide-react';
import useSettings from '@/hooks/settings/use-settings';
import useTranslations from '@/hooks/use-translations';

export default function StoreFooter() {
    const { tHome } = useTranslations();
    const { getSettingValue } = useSettings();

    const storeName = getSettingValue('site_name', tHome('store_name'));
    const supportPhone = getSettingValue('phone', tHome('support_phone'));
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-border bg-card text-card-foreground">
            <div className="container mx-auto px-4 py-12 md:py-14">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-base font-black text-primary-foreground">
                                {String(storeName).charAt(0).toUpperCase()}
                            </span>
                            <span className="text-xl font-extrabold tracking-tight">
                                {storeName}
                            </span>
                        </Link>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {tHome('footer_about')}
                        </p>

                        <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/40 p-3.5">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Phone className="size-4.5" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[11px] font-medium text-muted-foreground">
                                    {tHome('footer_got_question')}
                                </p>
                                <a
                                    href={`tel:${supportPhone}`}
                                    dir="ltr"
                                    className="text-sm font-extrabold text-primary hover:underline"
                                >
                                    {supportPhone}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                            {tHome('footer_useful_links')}
                        </h3>
                        <ul className="space-y-2.5 text-sm text-muted-foreground">
                            <li>
                                <a href="#products-section" className="transition-colors hover:text-primary">
                                    {tHome('nav_shop')}
                                </a>
                            </li>
                            <li>
                                <a href="#categories-section" className="transition-colors hover:text-primary">
                                    {tHome('all_categories')}
                                </a>
                            </li>
                            <li>
                                <a href="#brands-section" className="transition-colors hover:text-primary">
                                    {tHome('nav_brands')}
                                </a>
                            </li>
                            <li>
                                <a href="#newsletter-section" className="transition-colors hover:text-primary">
                                    {tHome('footer_link_about')}
                                </a>
                            </li>
                            <li>
                                <a href={`tel:${supportPhone}`} className="transition-colors hover:text-primary">
                                    {tHome('footer_link_contact')}
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                            {tHome('footer_customer_service')}
                        </h3>
                        <ul className="space-y-2.5 text-sm text-muted-foreground">
                            <li>
                                <a href="#features-section" className="transition-colors hover:text-primary">
                                    {tHome('footer_link_shipping')}
                                </a>
                            </li>
                            <li>
                                <a href="#features-section" className="transition-colors hover:text-primary">
                                    {tHome('footer_link_returns')}
                                </a>
                            </li>
                            <li>
                                <a href="#newsletter-section" className="transition-colors hover:text-primary">
                                    {tHome('footer_link_faq')}
                                </a>
                            </li>
                            <li>
                                <a href="#newsletter-section" className="transition-colors hover:text-primary">
                                    {tHome('footer_link_terms')}
                                </a>
                            </li>
                            <li>
                                <a href="#newsletter-section" className="transition-colors hover:text-primary">
                                    {tHome('footer_link_privacy')}
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* My Account */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                            {tHome('footer_my_account')}
                        </h3>
                        <ul className="space-y-2.5 text-sm text-muted-foreground">
                            <li>
                                <Link href="/login" className="transition-colors hover:text-primary">
                                    {tHome('sign_in')}
                                </Link>
                            </li>
                            <li>
                                <Link href="/cart" className="transition-colors hover:text-primary">
                                    {tHome('cart')}
                                </Link>
                            </li>
                            <li>
                                <a href="#products-section" className="transition-colors hover:text-primary">
                                    {tHome('footer_link_wishlist')}
                                </a>
                            </li>
                            <li>
                                <Link href="/cart" className="transition-colors hover:text-primary">
                                    {tHome('footer_link_track')}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="border-t border-border/60 bg-muted/30">
                <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-muted-foreground sm:flex-row">
                    <p>
                        © {year} <span className="font-semibold text-foreground">{storeName}</span>.{' '}
                        {tHome('footer_copyright')}
                    </p>
                    <div className="inline-flex items-center gap-2 font-medium text-foreground">
                        <ShieldCheck className="size-4 text-primary" />
                        <span>{tHome('footer_payment_secure')}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
