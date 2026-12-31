<?php
use App\Http\Controllers\api\ProductController;
use Illuminate\Support\Facades\Route;

Route::controller(ProductController::class)->group(function () {
    Route::get('/products', 'getProducts');
});