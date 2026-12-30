import { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
    ...config,
    name: config.name ?? "Mapa de Argentina Quiz",
    slug: config.slug ?? "GeografiaDeArgentina",
    android: {
        ...config.android,
        googleServicesFile:
            process.env.GOOGLE_SERVICES_JSON ?? "./google-services.json",
    },
});