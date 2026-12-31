<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BrandSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brands = [
            // International perfume brands
            [
                'name' => 'Dior / ديور',
                'logo' => 'https://www.google.com/s2/favicons?domain=dior.com&sz=256',
            ],
            [
                'name' => 'Chanel / شانيل',
                'logo' => 'https://www.google.com/s2/favicons?domain=chanel.com&sz=256',
            ],
            [
                'name' => 'Gucci / جوتشي',
                'logo' => 'https://www.google.com/s2/favicons?domain=gucci.com&sz=256',
            ],
            [
                'name' => 'Versace / فيرساتشي',
                'logo' => 'https://www.google.com/s2/favicons?domain=versace.com&sz=256',
            ],
            [
                'name' => 'Yves Saint Laurent / إيف سان لوران',
                'logo' => 'https://www.google.com/s2/favicons?domain=ysl.com&sz=256',
            ],
            [
                'name' => 'Armani / أرماني',
                'logo' => 'https://www.google.com/s2/favicons?domain=armani.com&sz=256',
            ],
            [
                'name' => 'Tom Ford / توم فورد',
                'logo' => 'https://www.google.com/s2/favicons?domain=tomford.com&sz=256',
            ],
            [
                'name' => 'Hugo Boss / هوجو بوس',
                'logo' => 'https://www.google.com/s2/favicons?domain=hugoboss.com&sz=256',
            ],

            // Arabic and Gulf perfume brands
            [
                'name' => 'Yara / يارا',
                'logo' => 'https://www.google.com/s2/favicons?domain=lattafa.com&sz=256',
            ],
            [
                'name' => 'Asad / أسد',
                'logo' => 'https://www.google.com/s2/favicons?domain=lattafa.com&sz=256',
            ],
            [
                'name' => 'Lattafa / لطافة',
                'logo' => 'https://www.google.com/s2/favicons?domain=lattafa.com&sz=256',
            ],
            [
                'name' => 'Afnan / أفنان',
                'logo' => 'https://www.google.com/s2/favicons?domain=afnan.com&sz=256',
            ],
            [
                'name' => 'Armaf / أرماف',
                'logo' => 'https://www.google.com/s2/favicons?domain=armaf.com&sz=256',
            ],
            [
                'name' => 'Rasasi / رساسي',
                'logo' => 'https://www.google.com/s2/favicons?domain=rasasi.com&sz=256',
            ],
            [
                'name' => 'Ajmal / أجمل',
                'logo' => 'https://www.google.com/s2/favicons?domain=ajmalperfume.com&sz=256',
            ],
            [
                'name' => 'Swiss Arabian / سويس أربيان',
                'logo' => 'https://www.google.com/s2/favicons?domain=swissarabian.com&sz=256',
            ],
            [
                'name' => 'Arabian Oud / العربية للعود',
                'logo' => 'https://www.google.com/s2/favicons?domain=arabianoud.com&sz=256',
            ],
            [
                'name' => 'Abdul Samad Al Qurashi / عبدالصمد القرشي',
                'logo' => 'https://www.google.com/s2/favicons?domain=abdulsamadalqurashi.com&sz=256',
            ],
            [
                'name' => 'Al Haramain / الحرمين',
                'logo' => 'https://www.google.com/s2/favicons?domain=alharamainperfumes.com&sz=256',
            ],
            [
                'name' => 'Ahmed Al Maghribi / أحمد المغربي',
                'logo' => 'https://www.google.com/s2/favicons?domain=ahmedalmaghribi.com&sz=256',
            ],
            [
                'name' => 'Nabeel / نبيل',
                'logo' => 'https://www.google.com/s2/favicons?domain=nabeel.com&sz=256',
            ],
            [
                'name' => 'Al Rehab / الرِحاب',
                'logo' => 'https://www.google.com/s2/favicons?domain=alrehab.com&sz=256',
            ],
            [
                'name' => 'Oud Elite / عود إيليت',
                'logo' => 'https://www.google.com/s2/favicons?domain=oudelite.com&sz=256',
            ],
            [
                'name' => 'Gissah / قصة',
                'logo' => 'https://www.google.com/s2/favicons?domain=gissah.com&sz=256',
            ],
            [
                'name' => 'Asq / عسق',
                'logo' => 'https://www.google.com/s2/favicons?domain=asqgrp.com&sz=256',
            ],
            [
                'name' => 'Khadlaj / خدلج',
                'logo' => 'https://www.google.com/s2/favicons?domain=khadlaj-perfumes.com&sz=256',
            ],
            [
                'name' => 'Mancera / مانسيرا',
                'logo' => 'https://www.google.com/s2/favicons?domain=manceraparfums.com&sz=256',
            ],
            [
                'name' => 'Montale / مونتال',
                'logo' => 'https://www.google.com/s2/favicons?domain=montaleparfums.com&sz=256',
            ],

            // Cosmetics brands
            [
                'name' => 'MAC / ماك',
                'logo' => 'https://www.google.com/s2/favicons?domain=maccosmetics.com&sz=256',
            ],
            [
                'name' => 'Maybelline / ميبيلين',
                'logo' => 'https://www.google.com/s2/favicons?domain=maybelline.com&sz=256',
            ],
            [
                'name' => 'L’Oréal / لوريال',
                'logo' => 'https://www.google.com/s2/favicons?domain=lorealparis.com&sz=256',
            ],
            [
                'name' => 'Nivea / نيفيا',
                'logo' => 'https://www.google.com/s2/favicons?domain=nivea.com&sz=256',
            ],
            [
                'name' => 'The Ordinary / ذا أورديناري',
                'logo' => 'https://www.google.com/s2/favicons?domain=theordinary.com&sz=256',
            ],
            [
                'name' => 'Garnier / غارنييه',
                'logo' => 'https://www.google.com/s2/favicons?domain=garnier.com&sz=256',
            ],
            [
                'name' => 'Clinique / كلينيك',
                'logo' => 'https://www.google.com/s2/favicons?domain=clinique.com&sz=256',
            ],
        ];

        foreach ($brands as $brand) {
            DB::table('brands')->updateOrInsert(
                ['name' => $brand['name']],
                [
                    'logo' => $brand['logo'],
                    'logo_id' => null,
                    'isActive' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }
}
