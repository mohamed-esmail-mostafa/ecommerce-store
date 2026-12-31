<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Services\CategoryService;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function __construct(protected CategoryService $categoryService) {}
    public function getCategories(){
        return response()->json([
            "data"=> $this->categoryService->getAllCategories(),
        ]);
    }
}
