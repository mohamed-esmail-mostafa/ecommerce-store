import { Head, router } from '@inertiajs/react';
import { useFormik } from 'formik';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import InputError from '@/components/input-error';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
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
import { Switch } from '@/components/ui/switch';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import useTranslations from '@/hooks/use-translations';
import AdminLayout from '@/layouts/admin-layout';

type SettingType = 'string' | 'number' | 'boolean' | 'json' | 'image';

type Setting = {
    id: number;
    key: string;
    label: string;
    value: string | null;
    type: SettingType;
    group: string | null;
};

type Props = {
    settings: Setting[];
};

type SettingFormValues = {
    key: string;
    label: string;
    value: string;
    type: SettingType;
    group: string;
    image: File | null;
};

const SETTING_TYPES: SettingType[] = [
    'string',
    'number',
    'boolean',
    'json',
    'image',
];

const emptyValues: SettingFormValues = {
    key: '',
    label: '',
    value: '',
    type: 'string',
    group: 'general',
    image: null,
};

export default function SettingsPage({ settings }: Props) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingSetting, setEditingSetting] = useState<Setting | null>(null);

    const { tCommon } = useTranslations();

    const translateError = (error?: string): string | undefined => {
        if (!error) {
            return undefined;
        }

        return tCommon(error, { defaultValue: error });
    };

    const validationSchema = Yup.object({
        key: Yup.string().required('key_required').max(255, 'max_255'),
        label: Yup.string().required('label_required').max(255, 'max_255'),
        type: Yup.string().oneOf(SETTING_TYPES).required('type_required'),
        group: Yup.string().nullable().max(255, 'max_255'),
        value: Yup.string()
            .nullable()
            .test('valid-typed-value', function (val) {
                const { type } = this.parent as SettingFormValues;

                if (!val) {
                    return true;
                }

                if (type === 'number' && Number.isNaN(Number(val))) {
                    return this.createError({ message: 'invalid_number' });
                }

                if (type === 'json') {
                    try {
                        JSON.parse(val);
                    } catch {
                        return this.createError({ message: 'invalid_json' });
                    }
                }

                return true;
            }),
        image: Yup.mixed<File>().nullable(),
    });

    const formik = useFormik<SettingFormValues>({
        initialValues: emptyValues,
        validationSchema,
        onSubmit: (values, { setSubmitting, setErrors }) => {
            const payload = {
                key: values.key,
                label: values.label,
                value: values.value,
                type: values.type,
                group: values.group,
                ...(values.type === 'image' && values.image instanceof File
                    ? { image: values.image }
                    : {}),
            };

            const isEditing = editingSetting !== null;
            const url = isEditing
                ? `/admin/settings/${editingSetting.id}`
                : '/admin/settings';

            const requestData = isEditing
                ? { ...payload, _method: 'put' as const }
                : payload;

            router.post(url, requestData, {
                forceFormData: values.type === 'image',
                onSuccess: () => {
                    toast.success(
                        tCommon(
                            isEditing ? 'setting_updated' : 'setting_created',
                        ),
                    );
                    setDialogOpen(false);
                    setEditingSetting(null);
                    formik.resetForm({ values: emptyValues });
                },
                onError: (errors) => {
                    setErrors(errors);
                    toast.error(tCommon('setting_save_error'));
                },
                onFinish: () => setSubmitting(false),
            });
        },
    });

    const openCreateDialog = () => {
        setEditingSetting(null);
        formik.resetForm({ values: emptyValues });
        setDialogOpen(true);
    };

    const openEditDialog = (setting: Setting) => {
        setEditingSetting(setting);
        formik.resetForm({
            values: {
                key: setting.key,
                label: setting.label,
                value: setting.value ?? '',
                type: setting.type,
                group: setting.group ?? 'general',
                image: null,
            },
        });
        setDialogOpen(true);
    };

    const closeDialog = (open: boolean) => {
        setDialogOpen(open);

        if (!open) {
            setEditingSetting(null);
            formik.resetForm({ values: emptyValues });
        }
    };

    const deleteSetting = (setting: Setting) => {
        if (!confirm(tCommon('confirm_delete'))) {
            return;
        }

        router.delete(`/admin/settings/${setting.id}`, {
            onSuccess: () => {
                toast.success(tCommon('setting_deleted'));
            },
        });
    };

    const renderCellValue = (setting: Setting) => {
        if (setting.type === 'boolean') {
            return setting.value === '1' ? tCommon('yes') : tCommon('no');
        }

        if (setting.type === 'image') {
            return setting.value ? (
                <img
                    src={setting.value}
                    alt={setting.label}
                    className="h-10 w-10 rounded-md border object-cover"
                />
            ) : (
                '-'
            );
        }

        return setting.value || '-';
    };

    return (
        <AdminLayout title={tCommon('settings')}>
            <Head title={tCommon('settings')} />

            <div className="space-y-6">
                <PageHeader
                    title={tCommon('settings')}
                    subtitle={tCommon('settings_description')}
                >
                    <Button onClick={openCreateDialog}>
                        <Plus className="size-4" />
                        {tCommon('add')}
                    </Button>
                </PageHeader>

                <div className="rounded-lg border bg-background">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>{tCommon('label')}</TableHead>
                                <TableHead>{tCommon('key')}</TableHead>
                                <TableHead>{tCommon('value')}</TableHead>
                                <TableHead>{tCommon('type')}</TableHead>
                                <TableHead>{tCommon('group')}</TableHead>
                                <TableHead className="text-end">
                                    {tCommon('actions')}
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {settings?.length > 0 ? (
                                settings.map((setting) => (
                                    <TableRow key={setting.id}>
                                        <TableCell className="font-medium">
                                            {setting.label}
                                        </TableCell>

                                        <TableCell dir="ltr">
                                            {setting.key}
                                        </TableCell>

                                        <TableCell className="max-w-48 truncate">
                                            {renderCellValue(setting)}
                                        </TableCell>

                                        <TableCell>
                                            {tCommon(setting.type)}
                                        </TableCell>

                                        <TableCell>
                                            {setting.group || '-'}
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex items-center justify-end gap-2">
                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="outline"
                                                    aria-label={tCommon('edit')}
                                                    onClick={() =>
                                                        openEditDialog(setting)
                                                    }
                                                >
                                                    <Pencil className="size-4" />
                                                </Button>

                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="destructive"
                                                    aria-label={tCommon(
                                                        'delete',
                                                    )}
                                                    onClick={() =>
                                                        deleteSetting(setting)
                                                    }
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={6}
                                        className="h-32 text-center text-muted-foreground"
                                    >
                                        {tCommon('no_data')}
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            <Dialog open={dialogOpen} onOpenChange={closeDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {editingSetting
                                ? tCommon('edit_setting')
                                : tCommon('add_setting')}
                        </DialogTitle>

                        <DialogDescription>
                            {tCommon('settings_description')}
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={formik.handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="label">{tCommon('label')}</Label>

                            <Input
                                id="label"
                                name="label"
                                value={formik.values.label}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tCommon('label_placeholder')}
                            />

                            <InputError
                                message={
                                    formik.touched.label
                                        ? translateError(formik.errors.label)
                                        : undefined
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="key">{tCommon('key')}</Label>

                            <Input
                                id="key"
                                name="key"
                                value={formik.values.key}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tCommon('key_placeholder')}
                                dir="ltr"
                            />

                            <InputError
                                message={
                                    formik.touched.key
                                        ? translateError(formik.errors.key)
                                        : undefined
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>{tCommon('type')}</Label>

                            <Select
                                value={formik.values.type}
                                onValueChange={(value: SettingType) => {
                                    void formik.setFieldValue('type', value);
                                    void formik.setFieldValue(
                                        'value',
                                        value === 'boolean' ? '0' : '',
                                    );
                                    void formik.setFieldValue('image', null);
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue
                                        placeholder={tCommon('select_type')}
                                    />
                                </SelectTrigger>

                                <SelectContent>
                                    {SETTING_TYPES.map((type) => (
                                        <SelectItem key={type} value={type}>
                                            {tCommon(type)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <InputError
                                message={translateError(formik.errors.type)}
                            />
                        </div>

                        {formik.values.type === 'image' ? (
                            <ImagePicker
                                id="setting-image"
                                label={tCommon('value')}
                                initialPreview={formik.values.value || null}
                                onChange={(file) => {
                                    void formik.setFieldValue('image', file);
                                    if (!file) {
                                        void formik.setFieldValue('value', '');
                                    }
                                }}
                                error={translateError(
                                    formik.errors.image ||
                                        (formik.touched.value
                                            ? formik.errors.value
                                            : undefined),
                                )}
                            />
                        ) : (
                            <div className="space-y-2">
                                <Label htmlFor="value">
                                    {tCommon('value')}
                                </Label>

                                {formik.values.type === 'boolean' ? (
                                    <div className="flex items-center gap-3">
                                        <Switch
                                            checked={
                                                formik.values.value === '1'
                                            }
                                            onCheckedChange={(checked) =>
                                                void formik.setFieldValue(
                                                    'value',
                                                    checked ? '1' : '0',
                                                )
                                            }
                                        />

                                        <span className="text-sm text-muted-foreground">
                                            {formik.values.value === '1'
                                                ? tCommon('enabled')
                                                : tCommon('disabled')}
                                        </span>
                                    </div>
                                ) : formik.values.type === 'json' ? (
                                    <Textarea
                                        id="value"
                                        name="value"
                                        value={formik.values.value}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        rows={4}
                                        dir="ltr"
                                        placeholder={tCommon(
                                            'json_placeholder',
                                        )}
                                    />
                                ) : (
                                    <Input
                                        id="value"
                                        name="value"
                                        type={
                                            formik.values.type === 'number'
                                                ? 'number'
                                                : 'text'
                                        }
                                        value={formik.values.value}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        placeholder={tCommon('enter_value')}
                                    />
                                )}

                                <InputError
                                    message={
                                        formik.touched.value
                                            ? translateError(
                                                  formik.errors.value,
                                              )
                                            : undefined
                                    }
                                />
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="group">{tCommon('group')}</Label>

                            <Input
                                id="group"
                                name="group"
                                value={formik.values.group}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tCommon('group_placeholder')}
                                dir="ltr"
                            />

                            <InputError
                                message={
                                    formik.touched.group
                                        ? translateError(formik.errors.group)
                                        : undefined
                                }
                            />
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => closeDialog(false)}
                            >
                                {tCommon('cancel')}
                            </Button>

                            <Button
                                type="submit"
                                disabled={formik.isSubmitting}
                            >
                                {formik.isSubmitting
                                    ? tCommon('saving')
                                    : editingSetting
                                      ? tCommon('update')
                                      : tCommon('save')}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </AdminLayout>
    );
}
