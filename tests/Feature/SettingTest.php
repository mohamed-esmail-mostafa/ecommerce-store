<?php

use App\Models\Setting;
use App\Services\CloudinaryService;
use Illuminate\Http\UploadedFile;
use Inertia\Testing\AssertableInertia as Assert;

test('settings page renders settings list', function () {
    $setting = Setting::factory()->create([
        'key' => 'site_name',
        'label' => 'Website Name',
        'value' => 'My App',
        'type' => 'string',
        'group' => 'general',
    ]);

    $this->get('/settings/page')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('settings/index')
            ->has('settings', 1)
            ->where('settings.0.id', $setting->id)
            ->where('settings.0.key', 'site_name')
        );
});

test('it creates a string setting and normalizes boolean settings', function () {
    $this->post('/admin/settings', [
        'key' => 'site_name',
        'label' => 'Website Name',
        'value' => 'Laravel App',
        'type' => 'string',
        'group' => 'general',
    ])->assertRedirect();

    $this->assertDatabaseHas('settings', [
        'key' => 'site_name',
        'label' => 'Website Name',
        'value' => 'Laravel App',
        'type' => 'string',
        'group' => 'general',
    ]);

    $this->post('/admin/settings', [
        'key' => 'maintenance_mode',
        'label' => 'Maintenance Mode',
        'value' => '1',
        'type' => 'boolean',
        'group' => 'system',
    ])->assertRedirect();

    $this->assertDatabaseHas('settings', [
        'key' => 'maintenance_mode',
        'value' => '1',
        'type' => 'boolean',
    ]);
});

test('it uploads an image setting to cloudinary on create', function () {
    $file = UploadedFile::fake()->image('logo.png');

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('uploadToCloudinary')
        ->once()
        ->withArgs(fn ($uploadedFile, $folder) => $uploadedFile instanceof UploadedFile && $folder === 'settings')
        ->andReturn([
            'url' => 'https://res.cloudinary.com/demo/image/upload/v1/settings/logo.webp',
            'public_id' => 'settings/logo',
        ]);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->post('/admin/settings', [
        'key' => 'site_logo',
        'label' => 'Website Logo',
        'value' => '',
        'image' => $file,
        'type' => 'image',
        'group' => 'branding',
    ])->assertRedirect();

    $this->assertDatabaseHas('settings', [
        'key' => 'site_logo',
        'type' => 'image',
        'value' => 'https://res.cloudinary.com/demo/image/upload/v1/settings/logo.webp',
    ]);
});

test('it updates a setting with the same key and replaces old cloudinary image', function () {
    $setting = Setting::factory()->create([
        'key' => 'site_logo',
        'label' => 'Website Logo',
        'type' => 'image',
        'value' => 'https://res.cloudinary.com/demo/image/upload/v100/settings/old_logo.webp',
        'group' => 'branding',
    ]);

    $newFile = UploadedFile::fake()->image('new-logo.png');

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('uploadToCloudinary')
        ->once()
        ->andReturn([
            'url' => 'https://res.cloudinary.com/demo/image/upload/v101/settings/new_logo.webp',
            'public_id' => 'settings/new_logo',
        ]);
    $mock->shouldReceive('deleteFromCloudinary')
        ->once()
        ->with('settings/old_logo')
        ->andReturn(true);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->put("/admin/settings/{$setting->id}", [
        'key' => 'site_logo',
        'label' => 'Updated Logo',
        'value' => $setting->value,
        'image' => $newFile,
        'type' => 'image',
        'group' => 'branding',
    ])->assertRedirect();

    $this->assertDatabaseHas('settings', [
        'id' => $setting->id,
        'label' => 'Updated Logo',
        'value' => 'https://res.cloudinary.com/demo/image/upload/v101/settings/new_logo.webp',
    ]);
});

test('it deletes an image setting and removes it from cloudinary', function () {
    $setting = Setting::factory()->create([
        'key' => 'favicon',
        'type' => 'image',
        'value' => 'https://res.cloudinary.com/demo/image/upload/v100/settings/favicon.webp',
    ]);

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('deleteFromCloudinary')
        ->once()
        ->with('settings/favicon')
        ->andReturn(true);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->delete("/admin/settings/{$setting->id}")
        ->assertRedirect();

    $this->assertDatabaseMissing('settings', ['id' => $setting->id]);
});

test('it validates typed values and unique keys', function () {
    Setting::factory()->create(['key' => 'existing_key']);

    $this->post('/admin/settings', [
        'key' => 'existing_key',
        'label' => 'Duplicate',
        'type' => 'string',
    ])->assertSessionHasErrors('key');

    $this->post('/admin/settings', [
        'key' => 'items_per_page',
        'label' => 'Items Per Page',
        'type' => 'number',
        'value' => 'not-a-number',
    ])->assertSessionHasErrors('value');

    $this->post('/admin/settings', [
        'key' => 'social_links',
        'label' => 'Social Links',
        'type' => 'json',
        'value' => '{invalid json',
    ])->assertSessionHasErrors('value');
});
