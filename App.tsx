import { useEffect, useState } from 'react'
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, Text } from 'react-native';
import MobileAds, { AdsConsent, AdsConsentStatus } from 'react-native-google-mobile-ads';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import { initLanguage } from './i18n';

import Home from "./app/screens/Home";
import StandingsScreen from "./app/screens/Standings";
import Options from "./app/screens/Options";
import Categories from "./app/screens/Categories";
import Playing from "./app/screens/Playing";
import Statistics from "./app/screens/Statistics";
import Tent from "./app/screens/Tent";
import ProfileEditScreen from "./app/screens/ProfileEdit";
import ProfileUserScreen from "./app/screens/ProfileUser";
import SignUpScreen from "./app/screens/SignUp";
import LoginScreen from "./app/screens/Login";
import ResetPasswordScreen from "./app/screens/ResetPassword";
import LoadingSplash from './app/components/response/LoadingSplash'

import UserGlobalContext from "./app/server/context/user.context";
import GameGlobalContext from "./app/server/context/game.context";
import { LanguageProvider } from './app/server/context/language.context';

import { useLanguage } from './app/hooks/useLanguage';

const Stack = createNativeStackNavigator();

(Text as any).defaultProps = (Text as any).defaultProps || {};
(Text as any).defaultProps.style = {
  fontFamily: 'Inter-Regular',
};

function AppContent() {

  const [appReady, setAppReady] = useState<boolean>(false)
  const { isLanguageReady, language } = useLanguage();

  useEffect(() => {

    const initializeAdsAndApp = async () => {

      try {

        const consentInfo = await AdsConsent.requestInfoUpdate();

        if (consentInfo.isConsentFormAvailable && consentInfo.status === AdsConsentStatus.REQUIRED) {
          await AdsConsent.showForm();
        }

        await MobileAds().initialize();

        await Font.loadAsync({
          'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
          'Inter-Medium': require('./assets/fonts/Inter-Medium.ttf'),
          'Inter-SemiBold': require('./assets/fonts/Inter-SemiBold.ttf'),
          'Inter-Bold': require('./assets/fonts/Inter-Bold.ttf')
        });

        await initLanguage();
        await new Promise(resolve => setTimeout(resolve, 1500));

      } catch (e) {
        console.warn(e);
      } finally {
        setAppReady(true);
        await SplashScreen.hideAsync();
      }
    };

    initializeAdsAndApp();
  }, []);

  if (!appReady || !isLanguageReady) {
    return <LoadingSplash />
  }

  return (
    <NavigationContainer key={language}>
      <UserGlobalContext>
        <GameGlobalContext>
          <StatusBar barStyle={"dark-content"} />
          <Stack.Navigator initialRouteName="Home" screenOptions={{
            headerShown: false
          }}>
            <Stack.Screen name="Home" component={Home} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="Standings" component={StandingsScreen} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="Playing" component={Playing as any} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="Categories" component={Categories} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="Options" component={Options} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="Statistics" component={Statistics} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="Tent" component={Tent} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="ProfileEdit" component={ProfileEditScreen} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="ProfileUser" component={ProfileUserScreen as any} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="SignUp" component={SignUpScreen} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{
              animation: 'flip'
            }} />
            <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} options={{
              animation: 'flip'
            }} />
          </Stack.Navigator>
        </GameGlobalContext>
      </UserGlobalContext>
    </NavigationContainer>
  );

}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}