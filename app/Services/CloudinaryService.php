<?php

namespace App\Services;

use Cloudinary\Cloudinary;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Log;
use Throwable;

class CloudinaryService
{
    private function cloudinary(): Cloudinary
    {
        return new Cloudinary([
            'cloud' => [
                'cloud_name' => config('services.cloudinary.cloud_name'),
                'api_key' => config('services.cloudinary.api_key'),
                'api_secret' => config('services.cloudinary.api_secret'),
            ],
        ]);
    }

    /**
     * Upload an image file, path, or base64 payload to Cloudinary.
     *
     * @return array{url: string, public_id: string}|null
     */
    public function uploadToCloudinary(mixed $file, string $folder): ?array
    {
        try {
            $source = $file instanceof UploadedFile ? $file->getRealPath() : $file;

            $result = $this->cloudinary()->uploadApi()->upload(
                $source,
                ['folder' => $folder]
            );

            return [
                'url' => (string) $result['secure_url'],
                'public_id' => (string) $result['public_id'],
            ];
        } catch (Throwable $e) {
            Log::error('Cloudinary upload error: '.$e->getMessage(), [
                'exception' => $e,
            ]);

            return null;
        }
    }

    /**
     * @return array{url: string, public_id: string}|null
     */
    public function uploadBase64ToCloudinary(string $base64Data, string $folder): ?array
    {
        return $this->uploadToCloudinary($base64Data, $folder);
    }

    public function deleteFromCloudinary(?string $publicId): bool
    {
        if (! $publicId) {
            return false;
        }

        try {
            $this->cloudinary()->uploadApi()->destroy($publicId);

            return true;
        } catch (Throwable $e) {
            Log::warning('Cloudinary delete error: '.$e->getMessage(), [
                'public_id' => $publicId,
            ]);

            return false;
        }
    }

    /**
     * Extract the Cloudinary public ID from a secure URL when stored without a separate public_id column.
     */
    public function extractPublicIdFromUrl(?string $url): ?string
    {
        if (! $url || ! str_contains($url, 'res.cloudinary.com')) {
            return null;
        }

        $path = parse_url($url, PHP_URL_PATH);

        if (! is_string($path)) {
            return null;
        }

        if (! preg_match('#/upload/(?:v\d+/)?(.+?)\.[a-zA-Z0-9]+$#', $path, $matches)) {
            return null;
        }

        return $matches[1];
    }
}
