import React from 'react';
import { Link, router } from '@inertiajs/react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'sonner';
import {
  ArrowLeft,
  CheckCircle2,
  DollarSign,
  FolderTree,
  HelpCircle,
  ImageIcon,
  Layers,
  Package,
  Save,
  Sparkles,
  Tag,
  Ticket,
  Truck,
  User2,
} from 'lucide-react';


import PageHeader from '@/components/page-header';
import InputError from '@/components/input-error';
import ImagesPicker from '@/components/ui/images-picker';
import RichTextEditor from '@/components/ui/rich-text-editor';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

import useImports from '@/hooks/use-imports';
import { Supplier } from '@/types/supplier';
import { Category } from '@/types/category';
import { Brand } from '@/types/brand';
import useCreateProduct from './hooks/use-create-product';
import ProductForm from './components/product-form';
import useTranslations from '@/hooks/use-translations';
import AdminLayout from '@/layouts/admin-layout';

interface CreateProductPageProps {
  suppliers?: Supplier[];
  categories?: Category[];
  brands?: Brand[];
}

// interface ProductFormValues {
//   category_id: string;
//   supplier_id: string;
//   brand_id: string;
//   title: string;
//   slug: string;
//   sku: string;
//   description: string;
//   long_description: string;
//   price: string;
//   sale_price: string;
//   stock: string;
//   product_type: 'simple' | 'variant';
//   product_kind: 'physical' | 'digital';
//   is_active: boolean;
//   is_featured: boolean;
//   is_popular: boolean;
//   images: File[];
// }

export default function CreateProductPage({
  suppliers = [],
  categories = [],
  brands = [],
}: CreateProductPageProps) {
  const { tProducts } = useTranslations();
  const { formik } = useCreateProduct()

  // Validation Schema
  // const validationSchema = Yup.object({
  //   title: Yup.string().trim().required(t('validation.is_required')),
  //   category_id: Yup.string().required(t('validation.is_required')),
  //   price: Yup.number()
  //     .typeError(t('validation.is_required'))
  //     .min(0, t('validation.price_min'))
  //     .required(t('validation.is_required')),
  //   sale_price: Yup.number()
  //     .nullable()
  //     .transform((value, originalValue) => (String(originalValue).trim() === '' ? null : value))
  //     .min(0, t('validation.price_min')),
  //   stock: Yup.number()
  //     .typeError(t('validation.is_required'))
  //     .min(0, t('validation.stock_min'))
  //     .required(t('validation.is_required')),
  //   sku: Yup.string().nullable(),
  //   description: Yup.string().nullable(),
  //   long_description: Yup.string().nullable(),
  //   supplier_id: Yup.string().nullable(),
  //   brand_id: Yup.string().nullable(),
  // });

  // Formik Form
  // const formik = useFormik<ProductFormValues>({
  //   initialValues: {
  //     category_id: '',
  //     supplier_id: '',
  //     brand_id: '',
  //     title: '',
  //     slug: '',
  //     sku: '',
  //     description: '',
  //     long_description: '',
  //     price: '',
  //     sale_price: '',
  //     stock: '1',
  //     product_type: 'simple',
  //     product_kind: 'physical',
  //     is_active: true,
  //     is_featured: false,
  //     is_popular: false,
  //     images: [],
  //   },
  //   validationSchema,
  //   onSubmit: (values, { setSubmitting }) => {
  //     const formData = new FormData();
  //     formData.append('title', values.title);
  //     formData.append('category_id', values.category_id);
  //     if (values.supplier_id) formData.append('supplier_id', values.supplier_id);
  //     if (values.brand_id) formData.append('brand_id', values.brand_id);
  //     if (values.slug) formData.append('slug', values.slug);
  //     if (values.sku) formData.append('sku', values.sku);
  //     if (values.description) formData.append('description', values.description);
  //     if (values.long_description) formData.append('long_description', values.long_description);
  //     formData.append('price', values.price);
  //     if (values.sale_price) formData.append('sale_price', values.sale_price);
  //     formData.append('stock', values.stock);
  //     formData.append('product_type', values.product_type);
  //     formData.append('product_kind', values.product_kind);
  //     formData.append('is_active', values.is_active ? '1' : '0');
  //     formData.append('is_featured', values.is_featured ? '1' : '0');
  //     formData.append('is_popular', values.is_popular ? '1' : '0');

  //     // Multiple images
  //     if (values.images && values.images.length > 0) {
  //       values.images.forEach((file) => {
  //         formData.append('images[]', file);
  //       });
  //     }

  //     router.post('/store/product', formData, {
  //       onSuccess: () => {
  //         toast.success(t('common.saved_success'));
  //       },
  //       onError: (errors) => {
  //         toast.error(t('common.error'));
  //         Object.keys(errors).forEach((key) => {
  //           formik.setFieldError(key as any, errors[key]);
  //         });
  //       },
  //       onFinish: () => setSubmitting(false),
  //     });
  //   },
  // });

  const selectedCategory = categories.find((c) => String(c.id) === String(formik.values.category_id));
  const selectedSupplier = suppliers.find((s) => String(s.id) === String(formik.values.supplier_id));
  const selectedBrand = brands.find((b) => String(b.id) === String(formik.values.brand_id));

  return (
    <AdminLayout>
      <PageHeader title={tProducts('create_page_title')}>
        <div className="flex items-center gap-2">
          <Link href="/products/page">
            <Button variant="outline" size="sm" className="gap-1.5">
              <ArrowLeft className="w-4 h-4" />
              {tProducts('products_list')}
            </Button>
          </Link>
          <Button
            type="button"
            size="sm"
            disabled={formik.isSubmitting}
            onClick={() => formik.handleSubmit()}
            className="gap-1.5 shadow-sm"
          >
            <Save className="w-4 h-4" />
            {tProducts('save_product')}
          </Button>
        </div>
      </PageHeader>

    

      <ProductForm
        formik={formik}
        categories={categories}
        brands={brands}
        suppliers={suppliers}
        selectedCategory={selectedCategory}
        selectedBrand={selectedBrand}
      />
    </AdminLayout>
  );
}
