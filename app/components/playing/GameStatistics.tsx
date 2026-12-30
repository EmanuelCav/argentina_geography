import { memo } from 'react'
import { View } from 'react-native'

import Time from './components/gameStatistics/Time'
import QuestionGameStatistics from './components/gameStatistics/QuestionGameStatistics'
import Helps from './components/gameStatistics/Helps'
import Back from './components/gameStatistics/Back'

import { GameStatisticsPropsType } from '../../types/game.types'

import { playingStyles } from '../../styles/playing.styles'

const GameStatistics = memo(({ seconds, numberQuestion, dispatch, questions, isCorrect, isIncorrect, isFinish, isPreFinish, helps, changeHelp, isHelped, isGameError, exit, t }: GameStatisticsPropsType) => {
    return (
        <>
            {
                isGameError ?
                    <View style={playingStyles.containerGameStatistics}>
                        {
                            (isCorrect || isIncorrect) ? <Back exit={exit} t={t} /> :
                                <Helps isAnswered={isCorrect || isIncorrect || isHelped || helps === 0} helps={helps} changeHelp={changeHelp} />
                        }
                    </View> :
                    <View style={playingStyles.containerGameStatistics}>
                        <Time seconds={seconds} dispatch={dispatch}
                            isFinish={isFinish} isPreFinish={isPreFinish}
                        />
                        {
                            ((isCorrect || isIncorrect) && numberQuestion !== 1) ? <Back exit={exit} t={t} /> :
                                <Helps isAnswered={isCorrect || isIncorrect || isHelped || helps === 0} helps={helps} changeHelp={changeHelp} />
                        }
                        <QuestionGameStatistics questions={questions} numberQuestion={numberQuestion} />
                    </View>
            }
        </>
    )
})

export default GameStatistics