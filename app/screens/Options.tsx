import { useContext, useState } from 'react'

import Container from '../components/components/Container';
import AmountOptions from '../components/options/AmountOptions'
import AmountQuestions from '../components/options/AmountQuestions'
import ButtonAccept from '../components/components/ButtonAccept'
import SelectLanguage from '../components/options/SelectLanguage';
import ChangeLanguageOptions from '../components/options/ChangeLanguageOptions';

import { IOptionUser, IUser } from '../interface/User'
import { StackNavigation } from '../types/props.types'

import { UserContext } from '../server/context/user.context'

import { useLanguage } from '../hooks/useLanguage';

const Options = ({ navigation }: { navigation: StackNavigation }) => {

    const { amountOptions, amountQuestions, optionsAction } = useContext<IUser>(UserContext)
    const { t, changeLanguage, language } = useLanguage()

    const [isSelectLanguage, setIsSelectLanguage] = useState<boolean>(false)
    const [languageSelected, setLanguageSelected] = useState<string>(language);

    const [optionUser, setOptionUser] = useState<IOptionUser>(() => ({
        amountOptions,
        amountQuestions
    }))

    const handleOpenSelectLanguage = () => {
        setLanguageSelected(language);
        setIsSelectLanguage(true);
    };

    const goBack = () => {
        optionsAction!(optionUser, navigation)
    }

    return (
        <Container>
            {
                isSelectLanguage && <SelectLanguage setIsSelectLanguage={setIsSelectLanguage} changeLanguage={changeLanguage}
                    languageSelected={languageSelected} setLanguageSelected={setLanguageSelected} t={t} />
            }
            <ChangeLanguageOptions handleSelectLanguage={handleOpenSelectLanguage} t={t} language={language} />
            <AmountOptions amountOptions={optionUser.amountOptions} setOptionsUser={setOptionUser} t={t} />
            <AmountQuestions amountQuestions={optionUser.amountQuestions} setOptionsUser={setOptionUser} t={t} />
            <ButtonAccept text={t("accept")} handlePress={goBack} disabled={false} loading={false} />
        </Container>
    )
}

export default Options