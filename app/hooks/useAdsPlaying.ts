import { useEffect, useRef, useState } from "react";
import { Platform, StatusBar } from "react-native";
import {
    InterstitialAd,
    RewardedAd,
    AdEventType,
    RewardedAdEventType,
    TestIds,
} from "react-native-google-mobile-ads";
import { EXPO_INTERSTITIAL, EXPO_RECOMPESADO } from "@env";

const interstitialId = __DEV__ ? TestIds.INTERSTITIAL : EXPO_INTERSTITIAL;
const rewardedId = __DEV__ ? TestIds.REWARDED : EXPO_RECOMPESADO;

const interstitial = InterstitialAd.createForAdRequest(interstitialId);
const rewarded = RewardedAd.createForAdRequest(rewardedId);

export const useAdsPlaying = (onRewardEarned?: () => void) => {
    const [isIntersitialLoaded, setIsInterstitialLoaded] = useState(false);
    const [isRewardedLoaded, setIsRewardedLoaded] = useState(false);

    const onRewardEarnedRef = useRef(onRewardEarned);
    onRewardEarnedRef.current = onRewardEarned;

    useEffect(() => {
        interstitial.load();

        const unsubLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () =>
            setIsInterstitialLoaded(true)
        );
        const unsubOpened = interstitial.addAdEventListener(AdEventType.OPENED, () => {
            if (Platform.OS === "ios") StatusBar.setHidden(true);
        });
        const unsubClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
            if (Platform.OS === "ios") StatusBar.setHidden(false);
            setIsInterstitialLoaded(false);
            interstitial.load();
        });

        return () => {
            unsubLoaded();
            unsubOpened();
            unsubClosed();
        };
    }, []);

    useEffect(() => {
        rewarded.load();

        const unsubLoaded = rewarded.addAdEventListener(
            RewardedAdEventType.LOADED,
            () => setIsRewardedLoaded(true)
        );

        const unsubReward = rewarded.addAdEventListener(
            RewardedAdEventType.EARNED_REWARD,
            () => {
                setIsRewardedLoaded(false);
                onRewardEarnedRef.current?.();
            }
        );

        const unsubClosed = rewarded.addAdEventListener(AdEventType.CLOSED, () => {
            setIsRewardedLoaded(false);
            rewarded.load();
        });

        return () => {
            unsubLoaded();
            unsubReward();
            unsubClosed();
        };
    }, []);

    return {
        interstitial,
        rewarded,
        isIntersitialLoaded,
        isRewardedLoaded,
    };
};