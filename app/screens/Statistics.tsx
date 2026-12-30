import { useContext, useMemo } from "react";

import Container from "../components/components/Container";
import ButtonAccept from '../components/components/ButtonAccept'
import HeaderStatistics from "../components/statistics/HeaderStatistics";
import BodyStatistics from "../components/statistics/BodyStatistics";
import LoadingSplash from "../components/response/LoadingSplash";
import UserInfo from "../components/statistics/UserInfo";

import { StackNavigation } from '../types/props.types'
import { IUser } from "../interface/User";

import { UserContext } from '../server/context/user.context'

import { useLanguage } from "../hooks/useLanguage";
import { useConnection } from "../hooks/useConnection";
import { useAuth } from "../hooks/useAuth";

const Statistics = ({ navigation }: { navigation: StackNavigation }) => {

    const { categories: localTopics } = useContext<IUser>(UserContext)

    const isConnection = useConnection()
    const { t } = useLanguage()
    const { user, userData, loading } = useAuth()

    const activeTopics = useMemo(() => {
        const sourceTopics =
            user && userData && isConnection
                ? (userData.topics ?? [])
                : (localTopics ?? []);

        return [...sourceTopics].sort((a, b) => b.questions - a.questions);
    }, [user, userData, localTopics, isConnection]);    

    if (loading) return <LoadingSplash />

    return (
        <Container>
            {
                userData && <UserInfo navigation={navigation}
                    userData={userData} t={t} canConfigProfile={false} />
            }
            {
                (activeTopics.length > 0) &&
                <HeaderStatistics t={t} topics={activeTopics} record={userData ? userData.record : null} />
            }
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

export default Statistics