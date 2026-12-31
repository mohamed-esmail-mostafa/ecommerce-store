<?php


use App\Http\Controllers\api\BannerController;
use Illuminate\Support\Facades\Route;

Route::controller(BannerController::class)->group(function () {
    Route::get('/banners', 'getBanners');
});