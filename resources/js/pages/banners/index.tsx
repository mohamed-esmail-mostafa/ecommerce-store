import React, { useMemo, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { router } from '@inertiajs/react';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';

import PageHeader from '@/components/page-header';
import NoDataFound from '@/components/no-data-found';
import DeleteDialog from '@/components/delete-dialog';
import { Button } from '@/components/ui/button';

import AdminLayout from '@/layouts/admin-layout';
import { Banner } from '@/types/banner';
import useTranslations from '@/hooks/use-translations';

import BannerFilters from './components/banner-filters';
import BannerCard from './components/banner-card';
import BannerFormDialog from './components/banner-form-dialog';
import { BannerFormValues, BannerTypeFilter } from './types';

interface BannersPageProps {
    banners?: Banner[];
}

export default function BannersPage({ banners = [] }: BannersPageProps) {
    const { tBanners, tCommon } = useTranslations();

    // Modal & Dialog States
    const [showModal, setShowModal] = useState(false);
    const [editBanner, setEditBanner] = useState<Banner | null>(null);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [deleteBannerItem, setDeleteBannerItem] = useState<Banner | null>(null);

    // Filter & Search States
    const [selectedTypeFilter, setSelectedTypeFilter] = useState<BannerTypeFilter>('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Formik & Yup Setup
    const validationSchema = Yup.object({
        type: Yup.string()
            .oneOf(['slider', 'section'], tBanners('type_required'))
            .required(tBanners('type_required')),
        title: Yup.string().nullable().max(255),
        description: Yup.string().nullable().max(1000),
        link: Yup.string().nullable().max(500),
        button_text: Yup.string().nullable().max(100),
        is_active: Yup.boolean(),
        image: Yup.mixed().nullable(),
        mobile_image: Yup.mixed().nullable(),
    });

    const formik = useFormik<BannerFormValues>({
        initialValues: {
            title: editBanner?.title || '',
            description: editBanner?.description || '',
            type: editBanner?.type || 'slider',
            link: editBanner?.link || '',
            button_text: editBanner?.button_text || '',
            is_active: editBanner ? Boolean(editBanner.is_active) : true,
            image: editBanner?.image || null,
            mobile_image: editBanner?.mobile_image || null,
        },
        validationSchema,
        enableReinitialize: true,
        onSubmit: (values, { setSubmitting }) => {
            const formData = new FormData();
            formData.append('type', values.type);
            formData.append('title', values.title || '');
            formData.append('description', values.description || '');
            formData.append('link', values.link || '');
            formData.append('button_text', values.button_text || '');
            formData.append('is_active', values.is_active ? '1' : '0');

            if (values.image instanceof File) {
                formData.append('image', values.image);
            } else if (typeof values.image === 'string') {
                formData.append('image', values.image);
            } else if (values.image === null) {
                formData.append('image', '');
            }

            if (values.mobile_image instanceof File) {
                formData.append('mobile_image', values.mobile_image);
            } else if (typeof values.mobile_image === 'string') {
                formData.append('mobile_image', values.mobile_image);
            } else if (values.mobile_image === null) {
                formData.append('mobile_image', '');
            }

            if (editBanner) {
                // Update
                router.post(`/banners/update/${editBanner.id}`, formData, {
                    onSuccess: () => {
                        toast.success(tCommon('saved_success'));
                        setShowModal(false);
                        setEditBanner(null);
                        formik.resetForm();
                    },
                    onError: (errors) => {
                        toast.error(tCommon('error'));
                        Object.keys(errors).forEach((key) => {
                            formik.setFieldError(key, errors[key]);
                        });
                    },
                    onFinish: () => setSubmitting(false),
                });
            } else {
                // Create
                router.post('/banners/store', formData, {
                    onSuccess: () => {
                        toast.success(tCommon('saved_success'));
                        setShowModal(false);
                        formik.resetForm();
                    },
                    onError: (errors) => {
                        toast.error(tCommon('error'));
                        Object.keys(errors).forEach((key) => {
                            formik.setFieldError(key, errors[key]);
                        });
                    },
                    onFinish: () => setSubmitting(false),
                });
            }
        },
    });

    const handleOpenCreateModal = () => {
        setEditBanner(null);
        formik.resetForm({
            values: {
                title: '',
                description: '',
                type: 'slider',
                link: '',
                button_text: '',
                is_active: true,
                image: null,
                mobile_image: null,
            },
        });
        setShowModal(true);
    };

    const handleOpenEditModal = (banner: Banner) => {
        setEditBanner(banner);
        setShowModal(true);
    };

    const handleDeleteBanner = () => {
        if (!deleteBannerItem) return;

        router.delete(`/banners/delete/${deleteBannerItem.id}`, {
            onSuccess: () => {
                toast.success(tCommon('success'));
                setShowDeleteDialog(false);
                setDeleteBannerItem(null);
            },
            onError: () => {
                toast.error(tCommon('error'));
            },
        });
    };

    const handleToggleStatus = (banner: Banner) => {
        router.patch(`/banners/toggle/${banner.id}`, {}, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(tCommon('saved_success'));
            },
            onError: () => {
                toast.error(tCommon('error'));
            },
        });
    };

    // Filtered banners
    const filteredBanners = useMemo(() => {
        return banners.filter((banner) => {
            const matchesType =
                selectedTypeFilter === 'all' ? true : banner.type === selectedTypeFilter;

            const q = searchQuery.trim().toLowerCase();
            const matchesSearch =
                !q ||
                (banner.title && banner.title.toLowerCase().includes(q)) ||
                (banner.description && banner.description.toLowerCase().includes(q)) ||
                (banner.link && banner.link.toLowerCase().includes(q));

            return matchesType && matchesSearch;
        });
    }, [banners, selectedTypeFilter, searchQuery]);

    const totalCount = banners.length;
    const activeCount = banners.filter((b) => b.is_active).length;
    const sliderCount = banners.filter((b) => b.type === 'slider').length;
    const sectionCount = banners.filter((b) => b.type === 'section').length;

    return (
        <AdminLayout>
            {/* Header */}
            <PageHeader title={tBanners('page_title')}>
                <Button onClick={handleOpenCreateModal} className="gap-2">
                    <Plus className="w-4 h-4" />
                    {tBanners('add_banner')}
                </Button>
            </PageHeader>

            {/* Quick Stats & Filters */}
            <BannerFilters
                selectedTypeFilter={selectedTypeFilter}
                onTypeFilterChange={setSelectedTypeFilter}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                totalCount={totalCount}
                sliderCount={sliderCount}
                sectionCount={sectionCount}
                activeCount={activeCount}
            />

            {/* Main Content Area */}
            <div className="container mx-auto px-4 pb-12">
                {banners.length === 0 ? (
                    <NoDataFound>
                        <div className="mt-4">
                            <Button onClick={handleOpenCreateModal} className="gap-2">
                                <Plus className="w-4 h-4" />
                                {tBanners('add_banner')}
                            </Button>
                        </div>
                    </NoDataFound>
                ) : filteredBanners.length === 0 ? (
                    <div className="text-center py-12 bg-card rounded-xl border border-dashed p-8">
                        <p className="text-muted-foreground text-sm">{tCommon('no_results')}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredBanners.map((banner) => (
                            <BannerCard
                                key={banner.id}
                                banner={banner}
                                onToggleStatus={handleToggleStatus}
                                onEdit={handleOpenEditModal}
                                onDelete={(item) => {
                                    setDeleteBannerItem(item);
                                    setShowDeleteDialog(true);
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Create / Edit Modal Dialog */}
            <BannerFormDialog
                open={showModal}
                onOpenChange={setShowModal}
                editBanner={editBanner}
                formik={formik}
            />

            {/* Delete Confirmation Dialog */}
            <DeleteDialog
                showDeleteDialog={showDeleteDialog}
                setshowDeleteDialog={setShowDeleteDialog}
                handleDelete={handleDeleteBanner}
            />
        </AdminLayout>
    );
}
