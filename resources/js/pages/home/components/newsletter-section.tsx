import React from 'react';
import { Mail } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useTranslations from '@/hooks/use-translations';

export default function NewsletterSection() {
    const { tHome } = useTranslations();
    const [email, setEmail] = React.useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed || !trimmed.includes('@')) {
            toast.error(tHome('newsletter_invalid'));
            return;
        }
        toast.success(tHome('newsletter_success'));
        setEmail('');
    };

    return (
        <section id="newsletter-section" className="container mx-auto px-4 py-10 pb-14">
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-primary/5 p-8 shadow-xs sm:p-12">
                <div className="mx-auto flex max-w-2xl flex-col items-center space-y-4 text-center">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                        <Mail className="size-6" />
                    </div>

                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                        {tHome('newsletter_eyebrow')}
                    </span>

                    <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                        {tHome('newsletter_title')}
                    </h2>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                        {tHome('newsletter_desc')}
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-2 flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
                    >
                        <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={tHome('newsletter_placeholder')}
                            aria-label={tHome('newsletter_placeholder')}
                            className="h-11 flex-1 rounded-full bg-background px-5 text-sm"
                        />
                        <Button
                            type="submit"
                            className="h-11 rounded-full px-6 text-sm font-bold shadow-sm"
                        >
                            {tHome('newsletter_button')}
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}
