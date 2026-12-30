import AsyncStorage from '@react-native-async-storage/async-storage'
import * as Localization from 'expo-localization';

import { I18n } from 'i18n-js';

import en from './locales/en.json';
import es from './locales/es.json';
import pt from './locales/pt.json';

const i18n = new I18n({ en, es, pt })

i18n.enableFallback = true
i18n.defaultLocale = 'es'
i18n.defaultSeparator = '::'

export const SUPPORTED_LANGUAGES = ['en', 'pt', 'es'] as const
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const getDeviceLanguage = () => {
    const locales = Localization.getLocales();
    const deviceLanguage = locales?.[0]?.languageCode;
    return deviceLanguage?.toLowerCase() || 'es';
};

export const initLanguage = async () => {
    const savedLanguage = await AsyncStorage.getItem('language');
    const code = (savedLanguage || getDeviceLanguage()).toLowerCase().split(/[-_]/)[0];
    i18n.locale = SUPPORTED_LANGUAGES.includes(code as SupportedLanguage)
        ? (code as SupportedLanguage)
        : 'es';
};

export default i18n;