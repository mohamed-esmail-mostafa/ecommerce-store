<?php

namespace App\Http\Requests;

use App\Models\Setting;
use Illuminate\Contracts\Validation\ValidationRule;

class UpdateSettingRequest extends SettingRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $setting = $this->route('setting');
        $settingId = $setting instanceof Setting ? $setting->id : (is_numeric($setting) ? (int) $setting : null);

        return $this->baseRules($settingId);
    }
}
