<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


require __DIR__.'/api/banners.php';
require __DIR__.'/api/categories.php';
require __DIR__.'/api/products.php';
