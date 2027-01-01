export interface Brand {
    id: number;
    name: string;
    logo?: string | null;
    isActive?: number | boolean;
    products_count?: number;
    created_at?: string;
    updated_at?: string;
}
