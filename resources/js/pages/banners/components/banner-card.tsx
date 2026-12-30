import { Edit2, ExternalLink, Eye, EyeOff, Smartphone, Trash2 } from 'lucide-react';
import NoImage from '@/components/no-image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import { Banner } from '@/types/banner';

interface BannerCardProps {
    banner: Banner;
    onToggleStatus: (banner: Banner) => void;
    onEdit: (banner: Banner) => void;
    onDelete: (banner: Banner) => void;
}

export default function BannerCard({
    banner,
    onToggleStatus,
    onEdit,
    onDelete,
}: BannerCardProps) {
    const { tBanners, tCommon } = useTranslations();

    return (
        <Card className="overflow-hidden border border-border/70 hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
            <div>
                {/* Banner Image Preview Header */}
                <CardHeader className="p-0 relative group aspect-[16/8] bg-muted/30 overflow-hidden">
                    {banner.image ? (
                        <img
                            src={banner.image}
                            alt={banner.title || tBanners('banner_alt')}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <NoImage />
                    )}

                    {/* Badges Overlay */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                        <Badge
                            variant={banner.type === 'slider' ? 'default' : 'secondary'}
                            className="text-xs font-semibold backdrop-blur-md shadow-sm"
                        >
                            {banner.type === 'slider'
                                ? tBanners('slider_badge')
                                : tBanners('section_badge')}
                        </Badge>

                        <div className="flex items-center gap-1.5">
                            {banner.mobile_image && (
                                <Badge
                                    variant="outline"
                                    className="bg-black/60 text-white border-white/20 text-xs backdrop-blur-md px-1.5"
                                    title={tBanners('mobile_image')}
                                >
                                    <Smartphone className="w-3 h-3" />
                                </Badge>
                            )}
                            <Badge
                                variant={banner.is_active ? 'default' : 'destructive'}
                                className={`text-xs font-medium shadow-sm ${
                                    banner.is_active
                                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                        : ''
                                }`}
                            >
                                {banner.is_active
                                    ? tBanners('status_active')
                                    : tBanners('status_inactive')}
                            </Badge>
                        </div>
                    </div>
                </CardHeader>

                {/* Card Content */}
                <CardContent className="p-4 space-y-2.5">
                    <div>
                        <h3 className="font-semibold text-base line-clamp-1">
                            {banner.title || (
                                <span className="text-muted-foreground italic">
                                    ({tBanners('title')})
                                </span>
                            )}
                        </h3>
                        {banner.description && (
                            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                                {banner.description}
                            </p>
                        )}
                    </div>

                    {/* Link & CTA Info */}
                    <div className="pt-2 flex flex-wrap items-center gap-2 text-xs border-t border-border/50">
                        {banner.button_text && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">
                                {banner.button_text}
                            </span>
                        )}
                        {banner.link && (
                            <a
                                href={banner.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors max-w-[200px] truncate"
                                title={banner.link}
                            >
                                <ExternalLink className="w-3 h-3 mr-1 shrink-0" />
                                <span className="truncate">{banner.link}</span>
                            </a>
                        )}
                    </div>
                </CardContent>
            </div>

            {/* Card Footer Actions */}
            <CardFooter className="p-4 pt-0 flex items-center justify-between gap-2 border-t border-border/40 bg-muted/10">
                {/* Toggle Active Status */}
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onToggleStatus(banner)}
                    className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
                    title={
                        banner.is_active
                            ? tBanners('status_inactive')
                            : tBanners('status_active')
                    }
                >
                    {banner.is_active ? (
                        <>
                            <EyeOff className="w-3.5 h-3.5 mr-1 text-amber-500" />
                            {tBanners('status_inactive')}
                        </>
                    ) : (
                        <>
                            <Eye className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                            {tBanners('status_active')}
                        </>
                    )}
                </Button>

                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(banner)}
                        className="h-8 px-3 text-xs gap-1.5"
                    >
                        <Edit2 className="w-3.5 h-3.5" />
                        {tCommon('edit')}
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(banner)}
                        className="h-8 px-3 text-xs gap-1.5"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                        {tCommon('delete')}
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
}
