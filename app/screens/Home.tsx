import { Alert } from 'react-native';
import { useCallback, useContext, useEffect } from 'react'
import * as StoreReview from 'expo-store-review';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

import Container from '../components/components/Container';
import AdSwitcher from '../components/add/AdSwitcher';
import Menu from '../components/home/Menu'
import WarningEmail from '../components/home/WarningEmail';
import UserCard from '../components/home/UserCard';

import { StackNavigation } from '../types/props.types'
import { IUser } from '../interface/User'

import { UserContext } from '../server/context/user.context'

import { useConnection } from '../hooks/useConnection';
import { useLanguage } from '../hooks/useLanguage';
import { useAuth } from '../hooks/useAuth';

const Home = ({ navigation }: { navigation: StackNavigation }) => {

  const { isReviewed, isAdd } = useContext<IUser>(UserContext)

  const { user, userData, loading, resendVerificationEmail, emailVerified, refreshUserData } = useAuth()
  const isConnection = useConnection()
  const { t } = useLanguage()

  const handleLogin = () => {
    navigation.navigate("Login")
  }

  const handleRegister = () => {
    navigation.navigate("SignUp")
  }

  const handleResendEmail = async () => {
    try {
      await resendVerificationEmail()
      Alert.alert(
        t("email_sent_title"),
        t("email_sent_message")
      )
    } catch (error: any) {
      if (error?.code === "auth/daily-limit-reached") {
        Alert.alert(
          t("warning"),
          t("email_resend_daily_limit")
        )
        return
      }

      Alert.alert(
        t("error"),
        t("email_resend_wait")
      )
    }
  }

  const requestAppReview = async () => {

    try {

      const isAvailable = await StoreReview.isAvailableAsync()

      if (isAvailable) {
        await StoreReview.requestReview()
      }

    } catch (error) {
      console.error("Error requesting review:", error);
    }
  }

  useFocusEffect(
    useCallback(() => {
      if (user) {
        refreshUserData()
      }
    }, [user, refreshUserData])
  )

  useEffect(() => {

    (async () => {

      try {

        const storedCount = await AsyncStorage.getItem('reviewCount')
        const count = storedCount ? parseInt(storedCount, 10) : 0

        if (count % 15 === 0 && !isReviewed) {
          requestAppReview()
        }

        if (!isReviewed) {
          await AsyncStorage.setItem('reviewCount', (count + 1).toString());
        }

      } catch (error) {
        console.error("Error checking review count:", error);
      }

    })()

  }, [])

  return (
    <Container>

      {
        (user && !emailVerified) ? (
          <WarningEmail
            handleResendEmail={handleResendEmail}
            isConnection={isConnection}
            t={t}
          />
        ) : (
          <>
            {
              isConnection && isAdd && <AdSwitcher t={t} />
            }
          </>
        )
      }

      <UserCard
        userData={userData!}
        loading={loading}
        handleLogin={handleLogin}
        handleRegister={handleRegister}
        navigation={navigation}
        isConnection={isConnection}
        canConfigProfile={true}
        t={t}
      />

      <Menu navigation={navigation} isConnection={isConnection} t={t} />

    </Container>
  )
}

export default Home