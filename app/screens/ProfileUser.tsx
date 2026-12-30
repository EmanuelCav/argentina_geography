import { useEffect, useMemo, useState } from "react"
import { doc, getDoc } from "firebase/firestore"

import ButtonAccept from "../components/components/ButtonAccept"
import Container from "../components/components/Container"
import BodyStatistics from "../components/statistics/BodyStatistics"
import UserInfo from "../components/statistics/UserInfo"
import LoadingSplash from "../components/response/LoadingSplash"
import HeaderStatistics from "../components/statistics/HeaderStatistics"

import { IUserRegistered } from "../interface/User"
import { ProfileUserType } from "../types/props.types"

import { useLanguage } from "../hooks/useLanguage"

import { db } from "../providers/firebase"

const ProfileUserScreen = ({ navigation, route }: ProfileUserType) => {

    const { userId, initialUser } = route.params
    const { t } = useLanguage()

    const [profileData, setProfileData] = useState<IUserRegistered | null>(
        (initialUser as IUserRegistered) ?? null
    )
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        let mounted = true

        const fetchUserProfile = async () => {
            try {
                const docRef = doc(db, "users", userId)
                const docSnap = await getDoc(docRef)

                if (mounted && docSnap.exists()) {
                    setProfileData(docSnap.data() as IUserRegistered)
                }
            } catch (error) {
                console.log("Error fetching user profile:", error)
            } finally {
                if (mounted) {
                    setLoading(false)
                }
            }
        }

        fetchUserProfile()

        return () => {
            mounted = false
        }
    }, [userId])

    const activeTopics = useMemo(() => {
        const sourceTopics = profileData?.topics ?? []
        return [...sourceTopics].sort((a, b) => b.questions - a.questions)
    }, [profileData])

    if (loading || !profileData) return <LoadingSplash />

    return (
        <Container>
            {profileData && (
                <UserInfo
                    navigation={navigation}
                    userData={profileData}
                    t={t}
                    canConfigProfile={false}
                />
            )}
            {activeTopics.length > 0 && (
                <HeaderStatistics t={t} topics={activeTopics} record={profileData?.record ? profileData.record : 0} />
            )}
            <BodyStatistics categories={activeTopics} t={t} />
            <ButtonAccept
                text={t("return")}
                handlePress={() => navigation.goBack()}
                disabled={false}
                loading={false}
            />
        </Container>
    )
}

export default ProfileUserScreen