<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name_ar' => 'العطور',
                'name_en' => 'Perfumes',
                'description_ar' => 'اكتشف مجموعتنا المميزة من العطور الفاخرة للرجال والنساء.',
                'description_en' => 'Discover our exclusive collection of luxury perfumes for men and women.',
                'image' => 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&auto=format&fit=crop&q=85',
                'children' => [
                    ['name_ar' => 'عطور رجالي', 'name_en' => "Men's Perfumes"],
                    ['name_ar' => 'عطور حريمي', 'name_en' => "Women's Perfumes"],
                    ['name_ar' => 'عطور للجنسين', 'name_en' => 'Unisex Perfumes'],
                    ['name_ar' => 'عطور شرقية', 'name_en' => 'Oriental Perfumes'],
                    ['name_ar' => 'عطور فرنسية', 'name_en' => 'French Perfumes'],
                    ['name_ar' => 'عطور الشعر', 'name_en' => 'Hair Perfumes'],
                    ['name_ar' => 'بودي سبلاش', 'name_en' => 'Body Mist'],
                    ['name_ar' => 'مجموعات العطور', 'name_en' => 'Perfume Sets'],
                ],
            ],
            [
                'name_ar' => 'مستحضرات التجميل',
                'name_en' => 'Makeup',
                'description_ar' => 'كل ما تحتاجينه لإطلالة جذابة ومكياج متكامل.',
                'description_en' => 'Everything you need for a beautiful and complete makeup look.',
                'image' => 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&auto=format&fit=crop&q=85',
                'children' => [
                    ['name_ar' => 'مكياج الوجه', 'name_en' => 'Face Makeup'],
                    ['name_ar' => 'مكياج العيون', 'name_en' => 'Eye Makeup'],
                    ['name_ar' => 'أحمر الشفاه', 'name_en' => 'Lipstick'],
                    ['name_ar' => 'ملمع الشفاه', 'name_en' => 'Lip Gloss'],
                    ['name_ar' => 'كريم الأساس', 'name_en' => 'Foundation'],
                    ['name_ar' => 'الماسكارا', 'name_en' => 'Mascara'],
                    ['name_ar' => 'مستحضرات الأظافر', 'name_en' => 'Nail Products'],
                    ['name_ar' => 'أدوات المكياج', 'name_en' => 'Makeup Tools'],
                ],
            ],
            [
                'name_ar' => 'العناية بالبشرة',
                'name_en' => 'Skincare',
                'description_ar' => 'منتجات العناية اليومية لبشرة صحية ونضرة.',
                'description_en' => 'Daily skincare products for healthy and glowing skin.',
                'image' => 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&auto=format&fit=crop&q=85',
                'children' => [
                    ['name_ar' => 'غسول الوجه', 'name_en' => 'Face Cleansers'],
                    ['name_ar' => 'مرطبات الوجه', 'name_en' => 'Face Moisturizers'],
                    ['name_ar' => 'السيروم', 'name_en' => 'Serums'],
                    ['name_ar' => 'واقي الشمس', 'name_en' => 'Sunscreens'],
                    ['name_ar' => 'ماسكات الوجه', 'name_en' => 'Face Masks'],
                    ['name_ar' => 'مقشرات الوجه', 'name_en' => 'Face Exfoliators'],
                    ['name_ar' => 'مزيلات المكياج', 'name_en' => 'Makeup Removers'],
                    ['name_ar' => 'كريمات العين', 'name_en' => 'Eye Creams'],
                ],
            ],
            [
                'name_ar' => 'العناية بالشعر',
                'name_en' => 'Hair Care',
                'description_ar' => 'مجموعة متكاملة للعناية بالشعر والحفاظ على صحته وجماله.',
                'description_en' => 'Complete hair care products to maintain healthy and beautiful hair.',
                'image' => 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=900&auto=format&fit=crop&q=85',
                'children' => [
                    ['name_ar' => 'شامبو', 'name_en' => 'Shampoo'],
                    ['name_ar' => 'بلسم', 'name_en' => 'Conditioner'],
                    ['name_ar' => 'زيوت الشعر', 'name_en' => 'Hair Oils'],
                    ['name_ar' => 'ماسكات الشعر', 'name_en' => 'Hair Masks'],
                    ['name_ar' => 'كريمات الشعر', 'name_en' => 'Hair Creams'],
                    ['name_ar' => 'سيروم الشعر', 'name_en' => 'Hair Serums'],
                    ['name_ar' => 'منتجات تصفيف الشعر', 'name_en' => 'Hair Styling'],
                ],
            ],
            [
                'name_ar' => 'العناية بالجسم',
                'name_en' => 'Body Care',
                'description_ar' => 'منتجات تمنح جسمك النظافة والترطيب والانتعاش.',
                'description_en' => 'Products for body cleansing, hydration and freshness.',
                'image' => 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&auto=format&fit=crop&q=85',
                'children' => [
                    ['name_ar' => 'لوشن الجسم', 'name_en' => 'Body Lotion'],
                    ['name_ar' => 'شاور جل', 'name_en' => 'Shower Gel'],
                    ['name_ar' => 'مزيلات العرق', 'name_en' => 'Deodorants'],
                    ['name_ar' => 'مقشرات الجسم', 'name_en' => 'Body Scrubs'],
                    ['name_ar' => 'كريمات الجسم', 'name_en' => 'Body Creams'],
                    ['name_ar' => 'زيوت الجسم', 'name_en' => 'Body Oils'],
                ],
            ],
            [
                'name_ar' => 'العناية الشخصية',
                'name_en' => 'Personal Care',
                'description_ar' => 'منتجات العناية والنظافة الشخصية للاستخدام اليومي.',
                'description_en' => 'Everyday personal hygiene and care essentials.',
                'image' => 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=900&auto=format&fit=crop&q=85',
                'children' => [
                    ['name_ar' => 'العناية باليدين', 'name_en' => 'Hand Care'],
                    ['name_ar' => 'العناية بالقدمين', 'name_en' => 'Foot Care'],
                    ['name_ar' => 'العناية بالشفاه', 'name_en' => 'Lip Care'],
                    ['name_ar' => 'منتجات الاستحمام', 'name_en' => 'Bath Products'],
                ],
            ],
            [
                'name_ar' => 'أدوات التجميل',
                'name_en' => 'Beauty Accessories',
                'description_ar' => 'أدوات وإكسسوارات تساعدك في روتين الجمال اليومي.',
                'description_en' => 'Beauty tools and accessories for your daily routine.',
                'image' => 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&auto=format&fit=crop&q=85',
                'children' => [
                    ['name_ar' => 'فرش المكياج', 'name_en' => 'Makeup Brushes'],
                    ['name_ar' => 'إسفنج المكياج', 'name_en' => 'Makeup Sponges'],
                    ['name_ar' => 'حقائب المكياج', 'name_en' => 'Makeup Bags'],
                    ['name_ar' => 'مرايا التجميل', 'name_en' => 'Beauty Mirrors'],
                    ['name_ar' => 'أدوات العناية', 'name_en' => 'Beauty Tools'],
                ],
            ],
        ];

        foreach ($categories as $category) {
            $parentData = [
                'name_ar' => $category['name_ar'],
                'name_en' => $category['name_en'],
                'slug' => Str::slug($category['name_en']),
                'parent_id' => null,
                'description_ar' => $category['description_ar'],
                'description_en' => $category['description_en'],
                'image' => $category['image'],
                'public_id' => null,
                'is_active' => true,
                'updated_at' => now(),
            ];

            DB::table('categories')->updateOrInsert(
                [
                    'name_en' => $category['name_en'],
                    'parent_id' => null,
                ],
                [
                    ...$parentData,
                    'created_at' => now(),
                ]
            );

            $parentId = DB::table('categories')
                ->where('name_en', $category['name_en'])
                ->whereNull('parent_id')
                ->value('id');

            foreach ($category['children'] as $child) {
                $childData = [
                    'name_ar' => $child['name_ar'],
                    'name_en' => $child['name_en'],
                    'slug' => Str::slug(
                        $category['name_en'] . '-' . $child['name_en']
                    ),
                    'parent_id' => $parentId,
                    'description_ar' => null,
                    'description_en' => null,
                    'image' => null,
                    'public_id' => null,
                    'is_active' => true,
                    'updated_at' => now(),
                ];

                DB::table('categories')->updateOrInsert(
                    [
                        'name_en' => $child['name_en'],
                        'parent_id' => $parentId,
                    ],
                    [
                        ...$childData,
                        'created_at' => now(),
                    ]
                );
            }
        }
    }
}
