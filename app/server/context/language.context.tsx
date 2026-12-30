import { createContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n, {
    SUPPORTED_LANGUAGES,
    SupportedLanguage,
    getDeviceLanguage,
} from '../../../i18n';

interface LanguageContextType {
    language: SupportedLanguage;
    isLanguageReady: boolean;
    changeLanguage: (lang: string) => Promise<void>;
    t: (scope: string, options?: Record<string, any>) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const normalizeLanguage = (lang?: string | null): SupportedLanguage => {
    if (!lang) return 'es';
    const code = lang.toLowerCase().split(/[-_]/)[0];
    return SUPPORTED_LANGUAGES.includes(code as SupportedLanguage)
        ? (code as SupportedLanguage)
        : 'es';
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<SupportedLanguage>('es');
    const [isLanguageReady, setIsLanguageReady] = useState<boolean>(false);

    useEffect(() => {
        const loadSavedLanguage = async () => {
            try {
                const savedLanguage = await AsyncStorage.getItem('language');
                const resolvedLang = normalizeLanguage(savedLanguage || getDeviceLanguage());
                i18n.locale = resolvedLang;
                setLanguage(resolvedLang);
            } catch (error) {
                console.error('Error loading language:', error);
                i18n.locale = 'es';
                setLanguage('es');
            } finally {
                setIsLanguageReady(true);
            }
        };

        loadSavedLanguage();
    }, []);

    const changeLanguage = async (newLang: string) => {
        try {
            const normalized = normalizeLanguage(newLang);
            i18n.locale = normalized;
            await AsyncStorage.setItem('language', normalized);
            setLanguage(normalized);
        } catch (error) {
            console.error('Error saving language:', error);
        }
    };

    const t = (scope: string, options?: Record<string, any>) => {
        void language;
        return i18n.t(scope, options);
    };

    return (
        <LanguageContext.Provider value={{ language, isLanguageReady, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};