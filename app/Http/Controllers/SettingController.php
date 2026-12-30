<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSettingRequest;
use App\Http\Requests\UpdateSettingRequest;
use App\Models\Setting;
use App\Services\SettingService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function __construct(protected SettingService $settingService) {}

    public function index(): Response
    {
        return Inertia::render('settings/index', [
            'settings' => $this->settingService->list(),
        ]);
    }

    public function store(StoreSettingRequest $request): RedirectResponse
    {
        $this->settingService->create(
            $request->validated(),
            $request->file('image')
        );

        return back();
    }

    public function update(UpdateSettingRequest $request, Setting $setting): RedirectResponse
    {
        $this->settingService->update(
            $setting,
            $request->validated(),
            $request->file('image')
        );

        return back();
    }

    public function destroy(Setting $setting): RedirectResponse
    {
        $this->settingService->delete($setting);

        return back();
    }
}
