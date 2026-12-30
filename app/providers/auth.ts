import AsyncStorage from "@react-native-async-storage/async-storage"
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail
} from "firebase/auth"
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore"
import { auth, db } from "./firebase"

import { IUpdateProfilePayload } from "../interface/User"

import { getLocalDateKey } from "./playGame"

const normalizeUsername = (username: string) => {
  const clean = username.trim()
  return {
    username: clean,
    usernameLower: clean.toLowerCase()
  }
}

const createUsernameTakenError = () => {
  const error = new Error("Username already exists") as Error & { code?: string }
  error.code = "auth/username-already-in-use"
  return error
}

export const getCooldownStorageKey = (
  field: "username" | "main_location" | "secondary_location",
  uid: string
) => `${field}_updated_at_${uid}`

export const isUsernameTaken = async (username: string): Promise<boolean> => {
  const { usernameLower } = normalizeUsername(username)
  if (!usernameLower) return false

  const usersRef = collection(db, "users")
  const q = query(usersRef, where("usernameLower", "==", usernameLower), limit(1))
  const snapshot = await getDocs(q)

  return !snapshot.empty
}

export const isUsernameTakenByOther = async (username: string, currentUid: string): Promise<boolean> => {
  const { usernameLower } = normalizeUsername(username)
  if (!usernameLower) return false

  const usersRef = collection(db, "users")
  const q = query(usersRef, where("usernameLower", "==", usernameLower), limit(2))
  const snapshot = await getDocs(q)

  return snapshot.docs.some((d) => d.id !== currentUid)
}

export const signup = async (
  email: string,
  password: string,
  username: string,
  helps: number
) => {
  const normalizedEmail = email.trim().toLowerCase()
  const { username: cleanUsername, usernameLower } = normalizeUsername(username)

  const taken = await isUsernameTaken(usernameLower)
  if (taken) {
    throw createUsernameTakenError()
  }

  const res = await createUserWithEmailAndPassword(auth, normalizedEmail, password)

  await setDoc(doc(db, "users", res.user.uid), {
    username: cleanUsername,
    usernameLower,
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

  await sendEmailVerification(res.user)

  return res.user
}

export const login = async (
  email: string,
  password: string,
  setHelpsAction: (data: number) => void
) => {
  const normalizedEmail = email.trim().toLowerCase()
  const res = await signInWithEmailAndPassword(auth, normalizedEmail, password)

  const userDocRef = doc(db, "users", res.user.uid)
  const userSnap = await getDoc(userDocRef)

  if (userSnap.exists()) {
    const helpsFromDb = userSnap.data().helps
    setHelpsAction(typeof helpsFromDb === "number" ? helpsFromDb : 3)
  }

  return res.user
}

export const updateProfile = async ({
  username,
  main_location,
  secondary_location
}: IUpdateProfilePayload): Promise<void> => {
  const currentUser = auth.currentUser
  if (!currentUser) {
    throw new Error("No authenticated user")
  }

  const { username: cleanUsername, usernameLower } = normalizeUsername(username)
  const userDocRef = doc(db, "users", currentUser.uid)
  const currentSnap = await getDoc(userDocRef)
  const currentData = currentSnap.data() ?? {}

  const currentUsernameLower = currentData.usernameLower as string | undefined
  const usernameChanged = usernameLower !== currentUsernameLower
  const mainLocationChanged = main_location !== (currentData.main_location ?? null)
  const secondaryLocationChanged = secondary_location !== (currentData.secondary_location ?? null)

  if (!usernameChanged && !mainLocationChanged && !secondaryLocationChanged) return

  if (usernameLower !== currentUsernameLower) {
    const taken = await isUsernameTakenByOther(usernameLower, currentUser.uid)
    if (taken) {
      throw createUsernameTakenError()
    }
  }

  await updateDoc(userDocRef, {
    username: cleanUsername,
    usernameLower,
    main_location,
    secondary_location,
    updated_at: serverTimestamp()
  })

  const nowStr = String(Date.now())

  if (usernameChanged) {
    await AsyncStorage.setItem(getCooldownStorageKey("username", currentUser.uid), nowStr)
  }
  if (mainLocationChanged) {
    await AsyncStorage.setItem(getCooldownStorageKey("main_location", currentUser.uid), nowStr)
  }
  if (secondaryLocationChanged) {
    await AsyncStorage.setItem(getCooldownStorageKey("secondary_location", currentUser.uid), nowStr)
  }
}

export const resetPassword = async (email: string): Promise<void> => {
  const normalizedEmail = email.trim().toLowerCase()
  await sendPasswordResetEmail(auth, normalizedEmail)
}

const getResendStorageKey = (uid: string) => `last_verification_email_${uid}`

export const canResendVerificationToday = async (uid: string): Promise<boolean> => {
  const lastSentDate = await AsyncStorage.getItem(getResendStorageKey(uid))
  return lastSentDate !== getLocalDateKey()
}

export const markVerificationSentToday = async (uid: string): Promise<void> => {
  await AsyncStorage.setItem(getResendStorageKey(uid), getLocalDateKey())
}