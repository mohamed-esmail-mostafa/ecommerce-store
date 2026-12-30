import { FormikProps } from 'formik';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import ImagePicker from '@/components/ui/image-picker';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import useTranslations from '@/hooks/use-translations';
import { Banner, BannerType } from '@/types/banner';
import { BannerFormValues } from '../types';

interface BannerFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editBanner: Banner | null;
    formik: FormikProps<BannerFormValues>;
}

export default function BannerFormDialog({
    open,
    onOpenChange,
    editBanner,
    formik,
}: BannerFormDialogProps) {
    const { tBanners, tCommon } = useTranslations();

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col p-0 overflow-hidden">
                <DialogHeader className="p-6 pb-2 border-b">
                    <DialogTitle className="text-xl font-bold">
                        {editBanner ? tBanners('edit_banner') : tBanners('add_banner')}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-muted-foreground">
                        {tBanners('page_subtitle')}
                    </DialogDescription>
                </DialogHeader>

                <form
                    onSubmit={formik.handleSubmit}
                    className="overflow-y-auto flex-1 p-6 space-y-5"
                    encType="multipart/form-data"
                >
                    {/* Banner Type Selection */}
                    <div className="space-y-1.5">
                        <Label htmlFor="type" className="text-xs font-semibold">
                            {tBanners('type')} <span className="text-destructive">*</span>
                        </Label>
                        <Select
                            value={formik.values.type}
                            onValueChange={(val: BannerType) => formik.setFieldValue('type', val)}
                        >
                            <SelectTrigger className="w-full h-10 rounded-lg">
                                <SelectValue placeholder={tBanners('select_type')} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="slider">
                                    {tBanners('type_slider')}
                                </SelectItem>
                                <SelectItem value="section">
                                    {tBanners('type_section')}
                                </SelectItem>
                            </SelectContent>
                        </Select>
                        {formik.touched.type && formik.errors.type && (
                            <InputError message={formik.errors.type as string} />
                        )}
                    </div>

                    {/* Images Upload: Desktop & Mobile */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <ImagePicker
                                id="banner-desktop-image"
                                label={tBanners('desktop_image')}
                                initialPreview={
                                    typeof formik.values.image === 'string'
                                        ? formik.values.image
                                        : null
                                }
                                onChange={(file) => formik.setFieldValue('image', file)}
                                error={
                                    formik.touched.image && formik.errors.image
                                        ? (formik.errors.image as string)
                                        : undefined
                                }
                            />
                        </div>

                        <div className="space-y-1.5">
                            <ImagePicker
                                id="banner-mobile-image"
                                label={tBanners('mobile_image')}
                                initialPreview={
                                    typeof formik.values.mobile_image === 'string'
                                        ? formik.values.mobile_image
                                        : null
                                }
                                onChange={(file) => formik.setFieldValue('mobile_image', file)}
                                error={
                                    formik.touched.mobile_image && formik.errors.mobile_image
                                        ? (formik.errors.mobile_image as string)
                                        : undefined
                                }
                            />
                        </div>
                    </div>

                    {/* Title Input */}
                    <div className="space-y-1.5">
                        <Label htmlFor="title" className="text-xs font-semibold">
                            {tBanners('title')}
                        </Label>
                        <Input
                            id="title"
                            name="title"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tBanners('title_placeholder')}
                            className="rounded-lg"
                        />
                        {formik.touched.title && formik.errors.title && (
                            <InputError message={formik.errors.title} />
                        )}
                    </div>

                    {/* Description Textarea */}
                    <div className="space-y-1.5">
                        <Label htmlFor="description" className="text-xs font-semibold">
                            {tBanners('description')}
                        </Label>
                        <Textarea
                            id="description"
                            name="description"
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tBanners('description_placeholder')}
                            rows={3}
                            className="rounded-lg resize-none"
                        />
                        {formik.touched.description && formik.errors.description && (
                            <InputError message={formik.errors.description} />
                        )}
                    </div>

                    {/* Link & Button Text Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="link" className="text-xs font-semibold">
                                {tBanners('link')}
                            </Label>
                            <Input
                                id="link"
                                name="link"
                                value={formik.values.link}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tBanners('link_placeholder')}
                                className="rounded-lg"
                            />
                            {formik.touched.link && formik.errors.link && (
                                <InputError message={formik.errors.link} />
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="button_text" className="text-xs font-semibold">
                                {tBanners('button_text')}
                            </Label>
                            <Input
                                id="button_text"
                                name="button_text"
                                value={formik.values.button_text}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tBanners('button_text_placeholder')}
                                className="rounded-lg"
                            />
                            {formik.touched.button_text && formik.errors.button_text && (
                                <InputError message={formik.errors.button_text} />
                            )}
                        </div>
                    </div>

                    {/* Active Status Checkbox */}
                    <div className="flex items-center space-x-2 pt-2">
                        <Checkbox
                            id="is_active"
                            checked={formik.values.is_active}
                            onCheckedChange={(checked) =>
                                formik.setFieldValue('is_active', Boolean(checked))
                            }
                        />
                        <Label htmlFor="is_active" className="text-xs font-medium cursor-pointer">
                            {tBanners('is_active_label')}
                        </Label>
                    </div>

                    <DialogFooter className="pt-4 border-t gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={formik.isSubmitting}
                        >
                            {tCommon('cancel')}
                        </Button>
                        <Button type="submit" disabled={formik.isSubmitting}>
                            {tCommon('save')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
