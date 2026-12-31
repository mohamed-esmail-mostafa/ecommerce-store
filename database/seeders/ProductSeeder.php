<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brands = DB::table('brands')
            ->pluck('id', 'name')
            ->toArray();

        $categories = DB::table('categories')
            ->pluck('id', 'name_en')
            ->toArray();

        $images = [
            'Perfumes' => 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&auto=format&fit=crop&q=85',
            'Makeup' => 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&auto=format&fit=crop&q=85',
            'Skincare' => 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&auto=format&fit=crop&q=85',
            'Hair Care' => 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=900&auto=format&fit=crop&q=85',
            'Body Care' => 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&auto=format&fit=crop&q=85',
            'Personal Care' => 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=900&auto=format&fit=crop&q=85',
            'Beauty Accessories' => 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&auto=format&fit=crop&q=85',
        ];

        /*
        |--------------------------------------------------------------------------
        | Product format
        |--------------------------------------------------------------------------
        | category, brand, title, price, sale_price, stock
        */

        $products = [

            // 1-20: Perfumes

            ['Men\'s Perfumes', 'Dior / ديور', 'Dior Sauvage Eau de Toilette 100ml', 6500, 5900, 20],
            ['Men\'s Perfumes', 'Dior / ديور', 'Dior Homme Intense 100ml', 7200, null, 15],
            ['Men\'s Perfumes', 'Yves Saint Laurent / إيف سان لوران', 'YSL Y Eau de Parfum 100ml', 6800, 6200, 18],
            ['Men\'s Perfumes', 'Armani / أرماني', 'Armani Acqua di Gio Eau de Parfum 125ml', 6200, null, 12],
            ['Men\'s Perfumes', 'Versace / فيرساتشي', 'Versace Eros Eau de Toilette 100ml', 4900, 4500, 25],
            ['Men\'s Perfumes', 'Tom Ford / توم فورد', 'Tom Ford Oud Wood Eau de Parfum 50ml', 11500, null, 8],
            ['Men\'s Perfumes', 'Lattafa / لطافة', 'Lattafa Asad Eau de Parfum 100ml', 1450, 1250, 40],
            ['Men\'s Perfumes', 'Lattafa / لطافة', 'Lattafa Asad Zanzibar 100ml', 1600, null, 30],
            ['Men\'s Perfumes', 'Afnan / أفنان', 'Afnan 9PM Eau de Parfum 100ml', 1850, 1650, 35],
            ['Men\'s Perfumes', 'Armaf / أرماف', 'Armaf Club de Nuit Intense Man 105ml', 2300, 2100, 30],

            ['Women\'s Perfumes', 'Dior / ديور', 'Dior J\'adore Eau de Parfum 100ml', 7500, 6900, 15],
            ['Women\'s Perfumes', 'Chanel / شانيل', 'Chanel Coco Mademoiselle 100ml', 9800, null, 10],
            ['Women\'s Perfumes', 'Yves Saint Laurent / إيف سان لوران', 'YSL Libre Eau de Parfum 90ml', 7900, 7400, 12],
            ['Women\'s Perfumes', 'Gucci / جوتشي', 'Gucci Flora Gorgeous Gardenia 100ml', 6800, null, 14],
            ['Women\'s Perfumes', 'Lattafa / لطافة', 'Lattafa Yara Eau de Parfum 100ml', 1350, 1200, 50],
            ['Women\'s Perfumes', 'Lattafa / لطافة', 'Lattafa Yara Moi 100ml', 1450, null, 35],
            ['Women\'s Perfumes', 'Lattafa / لطافة', 'Lattafa Khamrah 100ml', 1900, 1750, 40],
            ['Women\'s Perfumes', 'Afnan / أفنان', 'Afnan 9AM Pour Femme 100ml', 1750, null, 25],
            ['Women\'s Perfumes', 'Armaf / أرماف', 'Armaf Club de Nuit Woman 105ml', 1900, null, 20],
            ['Women\'s Perfumes', 'Versace / فيرساتشي', 'Versace Bright Crystal 90ml', 5100, 4700, 15],

            // 21-30: Makeup

            ['Face Makeup', 'Maybelline / ميبيلين', 'Maybelline Fit Me Matte Foundation', 650, 590, 40],
            ['Face Makeup', 'Maybelline / ميبيلين', 'Maybelline Instant Age Rewind Concealer', 550, null, 35],
            ['Face Makeup', 'L’Oréal / لوريال', 'L\'Oréal Infallible 24H Fresh Wear Foundation', 950, 890, 25],
            ['Face Makeup', 'MAC / ماك', 'MAC Studio Fix Fluid Foundation', 2200, null, 20],
            ['Face Makeup', 'Clinique / كلينيك', 'Clinique Even Better Makeup SPF 15', 2400, null, 12],

            ['Eye Makeup', 'Maybelline / ميبيلين', 'Maybelline Lash Sensational Mascara', 600, 550, 50],
            ['Eye Makeup', 'L’Oréal / لوريال', 'L\'Oréal Voluminous Lash Paradise Mascara', 750, null, 30],
            ['Eye Makeup', 'MAC / ماك', 'MAC Eye Shadow Single', 1100, null, 20],

            ['Lipstick', 'MAC / ماك', 'MAC Matte Lipstick Ruby Woo', 1450, 1350, 30],
            ['Lip Gloss', 'Maybelline / ميبيلين', 'Maybelline Lifter Gloss', 600, 550, 40],

            // 31-50: Skincare

           
            ['Face Cleansers', 'Garnier / غارنييه', 'Garnier Micellar Cleansing Water 400ml', 450, null, 45],
            ['Face Cleansers', 'Nivea / نيفيا', 'Nivea Refreshing Face Wash 150ml', 280, 250, 40],

           
            ['Face Moisturizers', 'Clinique / كلينيك', 'Clinique Moisture Surge 100H 50ml', 2900, null, 15],
            ['Face Moisturizers', 'Nivea / نيفيا', 'Nivea Soft Moisturizing Cream 200ml', 320, 290, 50],

            ['Serums', 'The Ordinary / ذا أورديناري', 'The Ordinary Niacinamide 10% + Zinc 1%', 950, 890, 30],
            ['Serums', 'The Ordinary / ذا أورديناري', 'The Ordinary Hyaluronic Acid 2% + B5', 1050, null, 25],
            ['Serums', 'L’Oréal / لوريال', 'L\'Oréal Revitalift 1.5% Hyaluronic Acid Serum', 1350, 1250, 20],
            ['Serums', 'Garnier / غارنييه', 'Garnier Vitamin C Brightening Serum', 850, null, 25],

           
            ['Sunscreens', 'Nivea / نيفيا', 'Nivea Sun UV Face Shine Control SPF50', 650, 590, 35],

            ['Face Masks', 'Garnier / غارنييه', 'Garnier Hydra Bomb Tissue Mask', 180, null, 40],
            ['Face Masks', 'L’Oréal / لوريال', 'L\'Oréal Pure Clay Detox Mask', 550, 490, 25],

            ['Face Exfoliators', 'The Ordinary / ذا أورديناري', 'The Ordinary AHA 30% + BHA 2% Peeling Solution', 1150, null, 20],
            ['Face Exfoliators', 'Garnier / غارنييه', 'Garnier Pure Active 3 in 1', 420, null, 30],

            ['Makeup Removers', 'Garnier / غارنييه', 'Garnier Micellar Water Vitamin C 400ml', 480, null, 35],
            ['Eye Creams', 'Clinique / كلينيك', 'Clinique All About Eyes 15ml', 2100, null, 15],

            // 51-65: Hair Care

            ['Shampoo', 'L’Oréal / لوريال', 'L\'Oréal Elseve Hyaluron Plump Shampoo', 420, 380, 35],
            ['Shampoo', 'L’Oréal / لوريال', 'L\'Oréal Elvive Total Repair 5 Shampoo', 390, null, 40],
            ['Shampoo', 'Garnier / غارنييه', 'Garnier Ultra Doux Avocado Shampoo', 350, null, 30],

            ['Conditioner', 'L’Oréal / لوريال', 'L\'Oréal Elseve Hyaluron Plump Conditioner', 420, null, 30],
            ['Conditioner', 'Garnier / غارنييه', 'Garnier Ultra Doux Avocado Conditioner', 350, null, 25],

            ['Hair Oils', 'Garnier / غارنييه', 'Garnier Ultra Doux Argan Oil', 390, null, 25],
            ['Hair Oils', 'L’Oréal / لوريال', 'L\'Oréal Extraordinary Oil 100ml', 750, 690, 20],

            ['Hair Masks', 'L’Oréal / لوريال', 'L\'Oréal Elseve Total Repair 5 Mask', 550, null, 20],
            ['Hair Masks', 'Garnier / غارنييه', 'Garnier Hair Food Banana Mask', 650, 590, 25],

            ['Hair Creams', 'Garnier / غارنييه', 'Garnier Ultra Doux Hair Cream', 320, null, 30],
            ['Hair Creams', 'L’Oréal / لوريال', 'L\'Oréal Dream Lengths No Haircut Cream', 450, null, 20],

            ['Hair Serums', 'L’Oréal / لوريال', 'L\'Oréal Extraordinary Oil Serum', 750, null, 15],
            ['Hair Serums', 'Garnier / غارنييه', 'Garnier Fructis Sleek & Shine Serum', 420, null, 20],

            ['Hair Styling', 'L’Oréal / لوريال', 'L\'Oréal Studio Line Fix & Style Gel', 350, null, 20],
            ['Hair Styling', 'Garnier / غارنييه', 'Garnier Fructis Style Hair Gel', 300, null, 25],

            // 66-80: Body Care

            ['Body Lotion', 'Nivea / نيفيا', 'Nivea Cocoa Butter Body Lotion 400ml', 480, 440, 40],
            ['Body Lotion', 'Nivea / نيفيا', 'Nivea Express Hydration Body Lotion 400ml', 450, null, 35],
            ['Body Lotion', 'Garnier / غارنييه', 'Garnier Body Intensive 7 Days Lotion', 420, null, 30],

            ['Shower Gel', 'Nivea / نيفيا', 'Nivea Creme Care Shower Gel 250ml', 220, null, 40],
            ['Shower Gel', 'Nivea / نيفيا', 'Nivea Men Deep Shower Gel 250ml', 250, null, 30],

            ['Deodorants', 'Nivea / نيفيا', 'Nivea Black & White Invisible Roll-On', 180, null, 50],
            ['Deodorants', 'Nivea / نيفيا', 'Nivea Men Dry Impact Roll-On', 190, null, 40],

            ['Body Scrubs', 'The Ordinary / ذا أورديناري', 'The Ordinary Glycolic Acid 7% Exfoliating Toner', 1200, null, 20],
            ['Body Scrubs', 'Nivea / نيفيا', 'Nivea Skin Refining Scrub', 350, null, 25],

            ['Body Creams', 'Nivea / نيفيا', 'Nivea Creme Tin 150ml', 280, null, 35],
            ['Body Creams', 'Clinique / كلينيك', 'Clinique Deep Comfort Body Butter', 2500, null, 10],

            ['Body Oils', 'Nivea / نيفيا', 'Nivea Natural Glow Body Oil', 550, null, 20],
            ['Body Oils', 'Garnier / غارنييه', 'Garnier Body Beauty Oil', 480, null, 20],

            // 81-90: Personal Care

            ['Hand Care', 'Nivea / نيفيا', 'Nivea Intensive Moisture Hand Cream', 180, null, 35],
            ['Hand Care', 'Garnier / غارنييه', 'Garnier Hand Repair Cream', 220, null, 25],

            ['Foot Care', 'Nivea / نيفيا', 'Nivea Repair & Care Foot Cream', 250, null, 25],
            ['Foot Care', 'Garnier / غارنييه', 'Garnier Intensive Foot Care Cream', 280, null, 20],

            ['Lip Care', 'Nivea / نيفيا', 'Nivea Original Care Lip Balm', 150, null, 50],
            ['Lip Care', 'Maybelline / ميبيلين', 'Maybelline Baby Lips Lip Balm', 180, null, 40],

            ['Bath Products', 'Nivea / نيفيا', 'Nivea Creme Soft Bath Care', 280, null, 30],
            ['Bath Products', 'Nivea / نيفيا', 'Nivea Waterlily & Oil Shower Gel', 250, null, 30],

            ['Hand Care', 'Nivea / نيفيا', 'Nivea Soft Hand Cream', 160, null, 30],
            ['Lip Care', 'L’Oréal / لوريال', 'L\'Oréal Glow Paradise Balm-in-Lipstick', 650, null, 20],

            // 91-100: Beauty Accessories

            ['Makeup Brushes', 'MAC / ماك', 'MAC 170 Synthetic Rounded Slant Brush', 1800, null, 10],
            ['Makeup Brushes', 'MAC / ماك', 'MAC 217S Blending Brush', 1500, null, 12],

            ['Makeup Sponges', 'Maybelline / ميبيلين', 'Maybelline Makeup Blender Sponge', 350, null, 25],
            ['Makeup Sponges', 'L’Oréal / لوريال', 'L\'Oréal Infallible Blender Sponge', 400, null, 20],

            ['Makeup Bags', 'MAC / ماك', 'MAC Makeup Bag', 950, null, 15],
            ['Makeup Bags', 'Maybelline / ميبيلين', 'Maybelline Beauty Cosmetic Pouch', 450, null, 20],

            ['Beauty Mirrors', 'MAC / ماك', 'MAC Handheld Makeup Mirror', 650, null, 15],
            ['Beauty Mirrors', 'Maybelline / ميبيلين', 'Maybelline Compact Beauty Mirror', 350, null, 20],

            ['Beauty Tools', 'MAC / ماك', 'MAC Eyelash Curler', 950, null, 12],
            ['Beauty Tools', 'Maybelline / ميبيلين', 'Maybelline Eyebrow Tweezers', 250, null, 20],
        ];

        foreach ($products as $item) {
            [
                $categoryName,
                $brandName,
                $title,
                $price,
                $salePrice,
                $stock,
            ] = $item;

            $categoryId = $categories[$categoryName] ?? null;
            $brandId = $brands[$brandName] ?? null;

            if (!$categoryId) {
                throw new \RuntimeException(
                    "Category not found: {$categoryName}. Run CategorySeeder first."
                );
            }

            if (!$brandId) {
                throw new \RuntimeException(
                    "Brand not found: {$brandName}. Run BrandSeeder first."
                );
            }

            $slug = Str::slug($title);

            $description = "اكتشف {$title} واستمتع بجودة مميزة وتجربة استخدام رائعة.";

            $productData = [
                'category_id' => $categoryId,
                'supplier_id' => null,
                'title' => $title,
                'slug' => $slug,
                'description' => $description,
                'long_description' => $description,
                'sku' => 'PRD-' . strtoupper(substr(md5($slug), 0, 10)),
                'price' => $price,
                'sale_price' => $salePrice,
                'product_type' => 'simple',
                'product_kind' => 'physical',
                'brand_id' => $brandId,
                'brand' => $brandName,
                'stock' => $stock,
                'is_active' => true,
                'is_popular' => $stock >= 30,
                'is_featured' => $salePrice !== null,
                'updated_at' => now(),
            ];

            DB::table('products')->updateOrInsert(
                ['slug' => $slug],
                [
                    ...$productData,
                    'created_at' => now(),
                ]
            );

            $productId = DB::table('products')
                ->where('slug', $slug)
                ->value('id');

            $imageUrl = $images[$categoryName]
                ?? $images['Beauty Accessories'];

            DB::table('product_images')->updateOrInsert(
                [
                    'product_id' => $productId,
                    'order' => 0,
                ],
                [
                    'image' => $imageUrl,
                    'type' => 'image',
                    'size' => null,
                    'public_id' => null,
                    'updated_at' => now(),
                    'created_at' => now(),
                ]
            );
        }
    }
}
