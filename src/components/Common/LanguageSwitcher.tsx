import React, { useEffect } from 'react';
import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
// import { GlobalOutlined } from '@ant-design/icons'; // Optional: Add an icon if desired

const LanguageSwitcher: React.FC = () => {
    const { i18n } = useTranslation();

    // Ensure the selector shows the active language, handling region codes if necessary
    const currentLanguage = i18n.language?.split('-')[0] || 'en';

    useEffect(() => {
        // If the detected language is not in our list, fall back to english
        if (!['en', 'tr', 'es', 'fr', 'de'].includes(currentLanguage)) {
            i18n.changeLanguage('en');
        }
    }, [currentLanguage, i18n]);

    const handleChange = (value: string) => {
        i18n.changeLanguage(value);
    };

    return (
        <Select
            value={currentLanguage}
            style={{ width: 120, marginLeft: 'auto' }}
            onChange={handleChange}
            options={[
                { value: 'en', label: 'English' },
                { value: 'tr', label: 'Türkçe' },
                { value: 'es', label: 'Español' },
                { value: 'fr', label: 'Français' },
                { value: 'de', label: 'Deutsch' },
            ]}
        />
    );
};

export default LanguageSwitcher;
