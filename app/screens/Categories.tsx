import { useContext } from "react";
import { Text } from 'react-native'

import ButtonAccept from '../components/components/ButtonAccept'
import ShowCategories from '../components/categories/ShowCategories'
import TitleCategories from '../components/categories/TitleCategories'
import ActionsCategories from "../components/categories/ActionsCategories";
import Container from "../components/components/Container";
import Comeback from "../components/components/Comeback";

import { StackNavigation } from '../types/props.types'
import { IUser } from "../interface/User";
import { IGame } from "../interface/Game";

import { categoriesStyle } from "../styles/categories.styles";

import { UserContext } from '../server/context/user.context'
import { GameContext } from "../server/context/game.context";

import { useConnection } from "../hooks/useConnection";
import { useLanguage } from "../hooks/useLanguage";

import { allTopics } from "../utils/topics";

const Categories = ({ navigation }: { navigation: StackNavigation }) => {

    const { gameAction } = useContext<IGame>(GameContext)
    const { amountOptions, amountQuestions, topicsSelected = [], handleTopicSelect, categoryAllAction } = useContext<IUser>(UserContext)

    const isConnection = useConnection()
    const { t } = useLanguage()

    const accept = async () => {
        await gameAction!(topicsSelected, amountQuestions, amountOptions, navigation, isConnection)
    }

    return (
        <Container>
            <Comeback handleBack={() => navigation.goBack()} t={t} />
            <TitleCategories t={t} />
            <ActionsCategories categoryAllAction={categoryAllAction!} t={t} />
            {
                !isConnection && <Text style={categoriesStyle.textWithoutConnection}>{t("offline")}</Text>
            }
            <ShowCategories categories={allTopics} topicsSelected={topicsSelected} handleTopicSelect={handleTopicSelect} isConnection={isConnection} t={t} />
            <ButtonAccept text={t("start")} disabled={topicsSelected.length === 0}
                handlePress={accept} loading={false} />
        </Container>
    )
}

export default Categories