<?php

namespace App\Services;

use App\Models\Setting;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;

class SettingService
{
    public function __construct(protected CloudinaryService $cloudinaryService) {}

    /**
     * @return Collection<int, Setting>
     */
    public function list(): Collection
    {
        return Setting::query()
            ->latest('id')
            ->get();
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, ?UploadedFile $image = null): Setting
    {
        $payload = $this->prepareAttributes($data, $image);

        return Setting::query()->create($payload);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Setting $setting, array $data, ?UploadedFile $image = null): Setting
    {
        $previousImageUrl = $setting->type === 'image' ? $setting->value : null;
        $payload = $this->prepareAttributes($data, $image, $previousImageUrl);

        if ($previousImageUrl && ($payload['value'] !== $previousImageUrl || $payload['type'] !== 'image')) {
            $this->deleteCloudinaryImage($previousImageUrl);
        }

        $setting->update($payload);

        return $setting->fresh() ?? $setting;
    }

    public function delete(Setting $setting): void
    {
        if ($setting->type === 'image' && $setting->value) {
            $this->deleteCloudinaryImage($setting->value);
        }

        $setting->delete();
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array{key: string, label: string, value: string|null, type: string, group: string}
     */
    private function prepareAttributes(array $data, ?UploadedFile $image = null, ?string $existingValue = null): array
    {
        $type = is_string($data['type'] ?? null) ? $data['type'] : 'string';
        $rawValue = $data['value'] ?? null;
        $value = is_string($rawValue) ? $rawValue : null;

        if ($type === 'image') {
            if ($image instanceof UploadedFile) {
                $uploaded = $this->cloudinaryService->uploadToCloudinary($image, 'settings');

                if (! $uploaded) {
                    throw ValidationException::withMessages([
                        'image' => __('Failed to upload image to Cloudinary.'),
                    ]);
                }

                $value = $uploaded['url'];
            } elseif ($value === '' || $value === null) {
                $value = null;
            } elseif ($existingValue && $value === $existingValue) {
                $value = $existingValue;
            }
        } elseif ($type === 'boolean') {
            $value = $value === '1' || $value === 'true' ? '1' : '0';
        } elseif ($value === '') {
            $value = null;
        }

        $group = is_string($data['group'] ?? null) && $data['group'] !== ''
            ? $data['group']
            : 'general';

        return [
            'key' => is_string($data['key'] ?? null) ? $data['key'] : '',
            'label' => is_string($data['label'] ?? null) ? $data['label'] : '',
            'value' => $value,
            'type' => $type,
            'group' => $group,
        ];
    }

    private function deleteCloudinaryImage(string $url): void
    {
        $publicId = $this->cloudinaryService->extractPublicIdFromUrl($url);

        if ($publicId) {
            $this->cloudinaryService->deleteFromCloudinary($publicId);
        }
    }
}
