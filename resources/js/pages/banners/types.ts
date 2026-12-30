import { BannerType } from '@/types/banner';

export interface BannerFormValues {
    title: string;
    description: string;
    type: BannerType;
    link: string;
    button_text: string;
    is_active: boolean;
    image: File | string | null;
    mobile_image: File | string | null;
}

export type BannerTypeFilter = 'all' | 'slider' | 'section';
