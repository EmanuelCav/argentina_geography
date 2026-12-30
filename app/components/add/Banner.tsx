import { useState } from 'react';
import { View } from 'react-native'
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { EXPO_BANNER } from "@env";

import { generalStyles } from '../../styles/general.styles'

const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : `${EXPO_BANNER}`;

const Banner = () => {

    const [hasError, setHasError] = useState<boolean>(false);

    if (hasError) {
        return <View style={{ height: '10%' }} />;
    }

    return (
        <View style={generalStyles.containerBanner}>
            <BannerAd
                unitId={adUnitId}
                size={BannerAdSize.BANNER}
                onAdLoaded={() => {
                    setHasError(false);
                }}
                onAdFailedToLoad={(error) => {
                    console.warn('Error loading Banner:', error);
                    setHasError(true);
                }}
            />
        </View>
    );
}

export default Banner