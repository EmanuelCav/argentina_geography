import { useEffect, useState } from "react"
import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin"
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth"
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore"
import { EXPO_WEB_CLIENT } from "@env"

import { auth, db } from "./firebase"

import { generateRandomPlayerName } from "../utils/generator"

GoogleSignin.configure({
    webClientId: EXPO_WEB_CLIENT
})

interface GoogleSignInOptions {
    onSuccess?: () => void
    onLoadingChange?: (loading: boolean) => void
    setHelpsAction?: (data: number) => void
}

export const useGoogleAuth = () => {

    const [loadingGoogle, setLoadingGoogle] = useState(false)

    useEffect(() => {
        GoogleSignin.configure({
            webClientId: EXPO_WEB_CLIENT
        })
    }, [])

    const handleGoogleSignIn = async (
        helps: number,
        options?: GoogleSignInOptions
    ): Promise<boolean> => {

        if (loadingGoogle) return false

        setLoadingGoogle(true)
        options?.onLoadingChange?.(true)

        try {

            await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true })
            const response = await GoogleSignin.signIn()

            const idToken = response.data?.idToken

            if (!idToken) {
                throw new Error("Error to get id token")
            }

            const credential = GoogleAuthProvider.credential(idToken)
            const userCredential = await signInWithCredential(auth, credential)
            const firebaseUser = userCredential.user

            const userDocRef = doc(db, "users", firebaseUser.uid)
            const userSnap = await getDoc(userDocRef)

            if (!userSnap.exists()) {

                const baseUsername = generateRandomPlayerName()

                await setDoc(userDocRef, {
                    username: baseUsername,
                    usernameLower: baseUsername.toLowerCase(),
                    topics: [],
                    main_location: null,
                    secondary_location: null,
                    helps,
                    streak_days: 0,
                    score: 0,
                    record: 0,
                    daily_points: 0,
                    monthly_points: 0,
                    last_played_date: null,
                    last_played_month: null,
                    created_at: serverTimestamp(),
                    updated_at: serverTimestamp()
                })

            } else {
                const helpsFromDb = userSnap.data()?.helps
                options?.setHelpsAction?.(typeof helpsFromDb === "number" ? helpsFromDb : 3)
            }

            options?.onSuccess?.()
            return true
        } catch (error: any) {
            if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
                return false
            }
            console.log("Google Sign-In error:", error)
            throw error
        } finally {
            setLoadingGoogle(false)
            options?.onLoadingChange?.(false)
        }
    }

    return { handleGoogleSignIn, loadingGoogle }
}