<?php

use App\Http\Controllers\api\CategoryController;
use Illuminate\Support\Facades\Route;

Route::controller(CategoryController::class)->group(function () {
    Route::get('/categories', 'getCategories');
});