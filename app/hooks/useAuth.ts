import { useEffect, useState, useCallback } from "react"
import { AppState } from "react-native"
import { onAuthStateChanged, User, signOut, sendEmailVerification } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"

import { IUserRegistered } from "../interface/User"

import { auth, db } from "../providers/firebase"
import { canResendVerificationToday, markVerificationSentToday } from "../providers/auth"

export const useAuth = () => {

    const [user, setUser] = useState<User | null>(null)
    const [userData, setUserData] = useState<IUserRegistered | null>(null)
    const [emailVerified, setEmailVerified] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(true)

    const refreshUserData = useCallback(async () => {
        const current = auth.currentUser
        if (!current) {
            setUserData(null)
            return null
        }

        try {
            const docRef = doc(db, "users", current.uid)
            const docSnap = await getDoc(docRef)
            const data = docSnap.exists() ? (docSnap.data() as IUserRegistered) : null
            setUserData(data)
            return data
        } catch (error) {
            console.log("Error refreshing user data:", error)
            return null
        }
    }, [])

    const reloadUser = useCallback(async () => {
        if (!auth.currentUser) return false
        await auth.currentUser.reload()
        const verified = auth.currentUser.emailVerified
        setEmailVerified(verified)
        setUser({ ...auth.currentUser } as User)
        await refreshUserData()
        return verified
    }, [refreshUserData])

    const resendVerificationEmail = async () => {
        const current = auth.currentUser
        if (!current || current.emailVerified) return

        const allowed = await canResendVerificationToday(current.uid)
        if (!allowed) {
            const error = new Error("Daily verification email limit reached") as Error & { code?: string }
            error.code = "auth/daily-limit-reached"
            throw error
        }

        await sendEmailVerification(current)
        await markVerificationSentToday(current.uid)
    }


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                setUser(firebaseUser)
                setEmailVerified(firebaseUser.emailVerified)

                try {
                    const docRef = doc(db, "users", firebaseUser.uid)
                    const docSnap = await getDoc(docRef)

                    if (docSnap.exists()) {
                        setUserData(docSnap.data() as IUserRegistered)
                    } else {
                        setUserData(null)
                    }
                } catch (error) {
                    console.log("Error fetching user data:", error)
                }
            } else {
                setUser(null)
                setUserData(null)
                setEmailVerified(false)
            }

            setLoading(false)
        })

        return unsubscribe
    }, [])

    useEffect(() => {
        const subscription = AppState.addEventListener("change", (nextAppState) => {
            if (nextAppState === "active" && auth.currentUser && !auth.currentUser.emailVerified) {
                reloadUser()
            }
        })

        return () => subscription.remove()
    }, [reloadUser])

    const logout = async () => {
        await signOut(auth)
    }

    return {
        user,
        userData,
        loading,
        isAuthenticated: !!user,
        emailVerified,
        reloadUser,
        resendVerificationEmail,
        logout,
        refreshUserData
    }
}