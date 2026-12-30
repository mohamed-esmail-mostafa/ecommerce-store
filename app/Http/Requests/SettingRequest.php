<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

abstract class SettingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    protected function baseRules(?int $ignoreSettingId = null): array
    {
        $type = $this->input('type');

        $valueRules = ['nullable', 'string'];

        if ($type === 'number') {
            $valueRules[] = 'numeric';
        } elseif ($type === 'json') {
            $valueRules[] = 'json';
        }

        return [
            'key' => [
                'required',
                'string',
                'max:255',
                Rule::unique('settings', 'key')->ignore($ignoreSettingId),
            ],
            'label' => ['required', 'string', 'max:255'],
            'value' => $valueRules,
            'image' => ['nullable', 'image', 'max:5120'],
            'type' => ['required', 'string', 'in:string,number,boolean,json,image'],
            'group' => ['nullable', 'string', 'max:255'],
        ];
    }
}
