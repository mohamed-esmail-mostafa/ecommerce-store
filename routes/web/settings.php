<?php

use App\Http\Controllers\SettingController;
use Illuminate\Support\Facades\Route;

Route::controller(SettingController::class)->group(function () {
    Route::get('/settings/page', 'index')->name('settings.page');
    Route::get('/admin/settings', 'index')->name('admin.settings.index');
    Route::post('/admin/settings', 'store')->name('admin.settings.store');
    Route::put('/admin/settings/{setting}', 'update')->name('admin.settings.update');
    Route::delete('/admin/settings/{setting}', 'destroy')->name('admin.settings.destroy');
});
