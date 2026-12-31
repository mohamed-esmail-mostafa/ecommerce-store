<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BannerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
       $banners = [
            [
                'title' => 'اكتشف عطرك المميز',
                'description' => 'استمتع بمجموعة حصرية من العطور الفاخرة التي تعكس أناقتك وشخصيتك.',
                'image' => 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/perfumes',
                'button_text' => 'اكتشف العطور',
                'is_active' => true,
            ],
            [
                'title' => 'جمالك يبدأ من هنا',
                'description' => 'اكتشفي عالم الجمال مع مجموعة مختارة من مستحضرات التجميل والعناية.',
                'image' => 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/cosmetics',
                'button_text' => 'تسوقي الآن',
                'is_active' => true,
            ],
            [
                'title' => 'الفخامة في كل قطرة',
                'description' => 'عطور راقية بتفاصيل استثنائية تمنحك حضوراً لا يُنسى.',
                'image' => 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/perfumes',
                'button_text' => 'اكتشف المجموعة',
                'is_active' => true,
            ],
            [
                'title' => 'امنحي بشرتك العناية التي تستحقها',
                'description' => 'اكتشفي منتجات العناية بالبشرة لبشرة أكثر نضارة وإشراقاً.',
                'image' => 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/skincare',
                'button_text' => 'اكتشفي منتجاتنا',
                'is_active' => true,
            ],
            [
                'title' => 'أناقتك تبدأ من عطرك',
                'description' => 'اختاري عطرك المفضل واتركي انطباعاً يدوم أينما ذهبتِ.',
                'image' => 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/perfumes',
                'button_text' => 'اختاري عطرك',
                'is_active' => true,
            ],
            [
                'title' => 'كوني جميلة كل يوم',
                'description' => 'كل ما تحتاجينه لإطلالة متألقة وروتين جمال متكامل.',
                'image' => 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/cosmetics',
                'button_text' => 'تسوقي مستحضرات التجميل',
                'is_active' => true,
            ],
            [
                'title' => 'لمسة من الفخامة',
                'description' => 'منتجات تجميل وعناية مختارة بعناية لتمنحك تجربة استثنائية.',
                'image' => 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/cosmetics',
                'button_text' => 'اكتشفي المزيد',
                'is_active' => true,
            ],
            [
                'title' => 'هدية تليق بمن تحبين',
                'description' => 'اختاري من مجموعتنا المميزة هدية تعبّر عن ذوقك واهتمامك.',
                'image' => 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/perfumes',
                'button_text' => 'اكتشفي الهدايا',
                'is_active' => true,
            ],
            [
                'title' => 'تألقي بثقة',
                'description' => 'اكتشفي مستحضرات التجميل التي تبرز جمالك الطبيعي.',
                'image' => 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/cosmetics',
                'button_text' => 'تسوقي الآن',
                'is_active' => true,
            ],
            [
                'title' => 'حيث يلتقي الجمال بالأناقة',
                'description' => 'تسوقي مجموعتنا المختارة من العطور ومستحضرات التجميل.',
                'image' => 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=1920&auto=format&fit=crop&q=85',
                'public_id' => null,
                'mobile_image' => null,
                'public_mobile_id' => null,
                'type' => 'slider',
                'link' => '/cosmetics',
                'button_text' => 'اكتشفي مجموعتنا',
                'is_active' => true,
            ],
        ];

        foreach ($banners as $banner) {
            DB::table('banners')->updateOrInsert(
                ['title' => $banner['title']],
                [
                    ...$banner,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }
}
