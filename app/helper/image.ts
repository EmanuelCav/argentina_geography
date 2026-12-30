
import { Image } from 'expo-image';

const prefetchPromises = new Map<string, Promise<boolean>>();

export const prefetchImage = async (uri?: string): Promise<boolean> => {

    if (!uri) return false;

    const existingPromise = prefetchPromises.get(uri);

    if (existingPromise) {
        return existingPromise;
    }

    const promise = (async () => {

        try {

            const cachedImage = await Image.getCachePathAsync(uri);

            if (cachedImage) {
                return true;
            }

            return await Image.prefetch(uri, 'disk');

        } catch (error) {
            console.error('Error prefetching image:', error);
            return false;
        }

    })();

    prefetchPromises.set(uri, promise);

    try {
        return await promise;
    } finally {
        prefetchPromises.delete(uri);
    }
};
