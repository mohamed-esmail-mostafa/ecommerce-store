<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Services\BannerService;
use Illuminate\Http\Request;

class BannerController extends Controller
{
     public function __construct(protected BannerService $bannerService) {}
    public function getBanners(){
        return response()->json([
            "data"=> $this->bannerService->GetAll(),
        ]);
    }
}
