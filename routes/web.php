<?php

use Illuminate\Support\Facades\Route;

// Route::inertia('/', 'welcome')->name('home');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/web/public.php';
require __DIR__.'/settings.php';
require __DIR__.'/web/settings.php';
require __DIR__.'/web/banners.php';
require __DIR__.'/web/categories.php';
require __DIR__.'/web/brands.php';
require __DIR__.'/web/suppliers.php';
require __DIR__.'/web/products.php';
