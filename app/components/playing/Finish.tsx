import { View, Text, Modal } from 'react-native'

import { playingStyles } from '../../styles/playing.styles'

import { FinishPropsType } from '../../types/game.types'

import StatisticsFinish from './components/finish/StatisticsFinish'
import ActionsFinish from './components/finish/ActionsFinish'
import HelpAdd from './components/finish/HelpAdd'

const Finish = ({ seconds, corrects, questions, showErrors, continueHome, isGameError, isAdd, changeHelp,
    isConnection, isRecompensadoLoaded, isConnectionPlaying, t, earnedPoints, isNewRecord, user }: FinishPropsType) => {
    return (
        <Modal
            visible
            transparent
            statusBarTranslucent
        >
            <View style={playingStyles.containerPreFinish}>
                <View style={playingStyles.containFinish}>
                    {
                        isGameError ?
                            <View style={playingStyles.containerStatisticsFinish}>
                                <Text style={playingStyles.textPreFinish}>{t("successfulReview")}</Text>
                            </View>
                            :
                            <StatisticsFinish seconds={seconds} questions={questions} corrects={corrects} t={t}
                                earnedPoints={earnedPoints} isConnectionPlaying={isConnectionPlaying} isNewRecord={isNewRecord} user={user} />
                    }
                    {
                        isConnectionPlaying && isRecompensadoLoaded && <>
                            {
                                !isAdd ? <HelpAdd changeHelp={changeHelp} t={t} />
                                    : <Text style={playingStyles.textPreFinish}>{t("aidDelivered")}</Text>
                            }
                        </>
                    }
                    <ActionsFinish areErrors={corrects < questions} showErrors={showErrors} t={t}
                        continueHome={continueHome} isConnectionPlaying={isConnectionPlaying} isConnection={isConnection} />
                </View>
            </View>
        </Modal>
    )
}

export default Finish