import { Layers, Search, Sliders } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useTranslations from '@/hooks/use-translations';
import { BannerTypeFilter } from '../types';

interface BannerFiltersProps {
    selectedTypeFilter: BannerTypeFilter;
    onTypeFilterChange: (type: BannerTypeFilter) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
    totalCount: number;
    sliderCount: number;
    sectionCount: number;
    activeCount: number;
}

export default function BannerFilters({
    selectedTypeFilter,
    onTypeFilterChange,
    searchQuery,
    onSearchChange,
    totalCount,
    sliderCount,
    sectionCount,
    activeCount,
}: BannerFiltersProps) {
    const { tBanners, tCommon } = useTranslations();

    return (
        <div className="container mx-auto px-4 mb-6 space-y-4">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        type="button"
                        size="sm"
                        variant={selectedTypeFilter === 'all' ? 'default' : 'outline'}
                        onClick={() => onTypeFilterChange('all')}
                        className="rounded-lg text-xs"
                    >
                        <Layers className="w-3.5 h-3.5 mr-1" />
                        {tBanners('all_types')} ({totalCount})
                    </Button>
                    <Button
                        type="button"
                        size="sm"
                        variant={selectedTypeFilter === 'slider' ? 'default' : 'outline'}
                        onClick={() => onTypeFilterChange('slider')}
                        className="rounded-lg text-xs"
                    >
                        <Sliders className="w-3.5 h-3.5 mr-1" />
                        {tBanners('sliders')} ({sliderCount})
                    </Button>
                    <Button
                        type="button"
                        size="sm"
                        variant={selectedTypeFilter === 'section' ? 'default' : 'outline'}
                        onClick={() => onTypeFilterChange('section')}
                        className="rounded-lg text-xs"
                    >
                        <Layers className="w-3.5 h-3.5 mr-1" />
                        {tBanners('sections')} ({sectionCount})
                    </Button>
                </div>

                {/* Search & Active Counter */}
                <div className="flex items-center gap-3">
                    <Badge variant="outline" className="text-xs px-2.5 py-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 inline-block mr-1.5" />
                        {tBanners('active_banners')}: {activeCount}
                    </Badge>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder={tCommon('search')}
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            className="pl-9 h-9 text-xs rounded-lg"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
