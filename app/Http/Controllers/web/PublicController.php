<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class PublicController extends Controller
{
    public function homePage(){
        return Inertia::render("home/index");
    }
}
