<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Services\ProductService;

class ProductController extends Controller
{
  public function __construct( protected ProductService $productService) {} 


  public function getProducts(){
    return response()->json([
        "data"=> $this->productService->GetAllProducts()
    ]);
  }
}
