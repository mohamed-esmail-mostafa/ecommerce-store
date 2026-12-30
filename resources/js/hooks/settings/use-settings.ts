import { usePage } from '@inertiajs/react';

export interface Setting {
    id: number;
    key: string;
    value: string | null;
    type: string;
    group: string | null;
    label: string;
}

export default function useSettings() {
    const { settings } = usePage().props;

    const getSetting = (key: string) => {
        return settings.find((setting) => setting.key === key);
    };

    const getSettingValue = (
        key: string,
        defaultValue: any = null
    ) => {
        const setting = getSetting(key);

        if (!setting || setting.value === null) {
            return defaultValue;
        }

        switch (setting.type) {
            case 'boolean':
                return setting.value === '1' || setting.value === 'true';

            case 'integer':
                return Number.parseInt(setting.value, 10);

            case 'float':
                return Number.parseFloat(setting.value);

            case 'json':
            case 'array':
                try {
                    return JSON.parse(setting.value);
                } catch {
                    return defaultValue;
                }

            default:
                return setting.value;
        }
    };

    return {
        settings,
        getSetting,
        getSettingValue,
    };
}