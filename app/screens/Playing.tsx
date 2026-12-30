import { useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';

import { UserContext } from '../server/context/user.context'
import { GameContext } from '../server/context/game.context'

import { IGame, ISessionTopicAnswer } from '../interface/Game'
import { IUser } from '../interface/User'
import { HelpType, PlayingType } from '../types/props.types'

import Container from '../components/components/Container';
import Question from '../components/playing/Question'
import GameStatistics from '../components/playing/GameStatistics'
import Options from '../components/playing/Options'
import Answer from '../components/playing/Answer'
import PreFinish from '../components/playing/PreFinish'
import Finish from '../components/playing/Finish'
import ShowExit from '../components/playing/ShowExit';

import * as PlayingConstants from '../server/constants/playing.const';
import playingReducer from '../server/reducer/playing.reducer';
import { initialPlayingState } from '../server/value/playing.value';

import { calculateGamePoints, helpsOptions } from '../helper/playing'
import { prefetchImage } from '../helper/image';

import { useConnection } from '../hooks/useConnection';
import { useDisableBack } from '../hooks/useDisableBack';
import { useAdsPlaying } from '../hooks/useAdsPlaying';
import { useLanguage } from '../hooks/useLanguage';
import { useAuth } from '../hooks/useAuth';

import { addHelpsToUser, saveCompletedGameToUser } from '../providers/playGame';

const Playing = ({ navigation, route }: PlayingType) => {

    const { amountOptions, helpsAction, helps, isAdd, setIsReviewed, topicsSelected, recordTopicAnswer } = useContext<IUser>(UserContext)
    const { questions } = useContext<IGame>(GameContext)

    const [state, dispatch] = useReducer(playingReducer, initialPlayingState)

    const [isNewRecord, setIsNewRecord] = useState<boolean>(false)
    const [isExit, setIsExit] = useState<boolean>(false)

    const consumedHelpRef = useRef<string | null>(null);
    const statsSavedRef = useRef<boolean>(false)
    const recordedAnswerRef = useRef<string | null>(null)
    const sessionAnswersRef = useRef<ISessionTopicAnswer[]>([])

    const { user, refreshUserData } = useAuth()

    const handleRewardEarned = useCallback(async () => {

        dispatch({
            type: PlayingConstants.ADDS,
            payload: true,
        });

        helpsAction!("add");

        if (user) {

            const saved = await addHelpsToUser(2);

            if (saved) {
                await refreshUserData();
            }
        }

    }, [helpsAction, refreshUserData, user]);

    const { interstitial, rewarded, isIntersitialLoaded, isRewardedLoaded } =
        useAdsPlaying(handleRewardEarned);
    useDisableBack()
    const { t } = useLanguage()
    const isConnectionPlaying = useConnection()

    const [helpType, setHelpType] = useState<HelpType>('help')

    const optionsHelped = useMemo(() => {
        return helpsOptions(
            !state.flags.isGameError ? questions[state.progress.numberQuestion] : state.gameErrors[state.progress.numberQuestion],
            amountOptions
        )
    }, [state.progress.numberQuestion, state.flags.isGameError])

    const earnedPoints = useMemo(() => {
        if (!state.flags.isFinish || state.flags.isGameError) return 0
        return calculateGamePoints(
            state.progress.corrects,
            questions.length,
            amountOptions,
            state.time.seconds,
            topicsSelected ? topicsSelected.length : 1
        )
    }, [
        state.flags.isFinish,
        state.flags.isGameError,
        state.progress.corrects,
        questions.length,
        amountOptions,
        state.time.seconds,
        topicsSelected
    ])

    const currentQuestions = state.flags.isGameError
        ? state.gameErrors
        : questions;

    const nextQuestion = useCallback((value: string) => {

        if (value === (!state.flags.isGameError ? questions[state.progress.numberQuestion].answer : state.gameErrors[state.progress.numberQuestion].answer)) {
            dispatch({
                type: PlayingConstants.ANSWER_CORRECT
            })
        } else {
            if (!state.flags.isGameError) {
                dispatch({
                    type: PlayingConstants.ANSWER_INCORRECT,
                    payload: questions[state.progress.numberQuestion]
                })
            } else {
                dispatch({
                    type: PlayingConstants.ANSWER_INCORRECT,
                    payload: state.gameErrors[state.progress.numberQuestion]
                })
            }
        }

        dispatch({
            type: PlayingConstants.RESTART_ACTIONS_QUESTION
        })

        if (state.progress.numberQuestion === questions.length - 1 || state.progress.numberQuestion === state.gameErrors.length - 1) {
            dispatch({
                type: PlayingConstants.PRE_FINISH,
                payload: true
            })
        }
    }, [state.flags.isGameError, state.progress.numberQuestion, state.gameErrors, questions])

    const continueGame = () => {
        if (state.flags.isPreFinish) return

        dispatch({
            type: PlayingConstants.CONTINUE_GAME
        })
    }

    const preFinish = () => {
        dispatch({
            type: PlayingConstants.FINISH,
            payload: true
        })
    }

    const showErrors = () => {
        setIsNewRecord(false)
        dispatch({
            type: PlayingConstants.SHOW_ERRORS
        })
    }

    const continueHome = async () => {

        setIsReviewed!(false)

        try {

            const storedCount = await AsyncStorage.getItem('reviewCount')
            const count = storedCount ? parseInt(storedCount, 10) : 0

            if (isConnectionPlaying) {
                if ((interstitial.loaded || isIntersitialLoaded) && isAdd && count !== 0) {
                    interstitial.show()
                }
            }

            navigation.reset({
                index: 0,
                routes: [{ name: "Home" }],
            });

        } catch (error) {
            console.error("Error showing interstitial ad or navigate:", error);
            navigation.reset({
                index: 0,
                routes: [{ name: "Home" }],
            });
        }
    }

    const changeHelp = async (type: HelpType) => {

        try {

            if (type === "help") {
                setHelpType("help");
                dispatch({
                    type: PlayingConstants.HELPED,
                    payload: true,
                });
                return;
            }

            if (!isConnectionPlaying) return;

            if (rewarded.loaded || isRewardedLoaded) {
                await rewarded.show();
            } else {
                navigation.reset({
                    index: 0,
                    routes: [{ name: "Home" }],
                });
            }

        } catch (error) {
            console.error("Error showing rewarded ad:", error);
            navigation.reset({
                index: 0,
                routes: [{ name: "Home" }],
            });
        }
    }

    const handleHelp = (type: HelpType) => {
        helpsAction!(type)
    }

    useEffect(() => {

        const nextIndex = state.progress.numberQuestion + 1;

        if (nextIndex >= currentQuestions.length) return;

        const nextQuestion = currentQuestions[nextIndex];

        if (nextQuestion?.image) {
            prefetchImage(nextQuestion.image);
        }

    }, [
        state.progress.numberQuestion,
        state.flags.isGameError,
        state.gameErrors,
        questions
    ]);

    useEffect(() => {
        if (state.flags.isGameError) return;
        if (!state.flags.isCorrect && !state.flags.isIncorrect) {
            recordedAnswerRef.current = null;
            return;
        }

        const currentQuestion = questions[state.progress.numberQuestion];
        if (!currentQuestion) return;

        const answerKey = `main_${state.progress.numberQuestion}`;
        if (recordedAnswerRef.current === answerKey) return;

        recordedAnswerRef.current = answerKey;

        const isCorrect = Boolean(state.flags.isCorrect);
        const isImage = Boolean(currentQuestion.image);

        if (user) {
            sessionAnswersRef.current.push({
                category: currentQuestion.category,
                isCorrect,
                isImage
            });
        } else {
            recordTopicAnswer!(
                currentQuestion.category,
                isCorrect,
                isImage
            );
        }
    }, [
        user,
        state.flags.isCorrect,
        state.flags.isIncorrect,
        state.flags.isGameError,
        state.progress.numberQuestion,
        questions,
        recordTopicAnswer
    ]);

    useEffect(() => {
        if (!state.flags.isFinish || state.flags.isGameError) return;
        if (!user || statsSavedRef.current) return;

        statsSavedRef.current = true;
        const answersSnapshot = [...sessionAnswersRef.current];

        saveCompletedGameToUser(earnedPoints, answersSnapshot)
            .then(({ isNewRecord: brokeRecord }) => {
                setIsNewRecord(brokeRecord)
                return refreshUserData()
            })
            .catch((error) => {
                console.error("Error saving game stats to Firebase:", error);
                statsSavedRef.current = false;
            });
    }, [
        state.flags.isFinish,
        state.flags.isGameError,
        earnedPoints,
        user,
        refreshUserData
    ]);

    useEffect(() => {
        consumedHelpRef.current = null;
    }, [state.progress.numberQuestion, state.flags.isGameError]);

    useEffect(() => {

        if (!state.flags.isHelped || helpType !== "help") return;

        const helpKey = `${state.flags.isGameError ? "err" : "main"}_${state.progress.numberQuestion}`;
        if (consumedHelpRef.current === helpKey) return;

        consumedHelpRef.current = helpKey;

        handleHelp("help");

        if (!user) return;

        addHelpsToUser(-1)
            .then((saved) => {
                if (saved) return refreshUserData();
            })
            .catch((error) => {
                console.error("Error syncing spent help to Firebase:", error);
                consumedHelpRef.current = null;
            });
    }, [
        state.flags.isHelped,
        helpType,
        state.flags.isGameError,
        state.progress.numberQuestion,
        user,
        refreshUserData,
    ]);

    useEffect(() => {
        if (route.params.isConnection) {
            if (!isConnectionPlaying) {
                if (state.progress.numberQuestion === 0) {
                    navigation.replace("Categories")
                } else {
                    dispatch({
                        type: PlayingConstants.PRE_FINISH,
                        payload: true
                    })
                }
            }
        }
    }, [isConnectionPlaying])

    return (
        <Container>
            <Question question={!state.flags.isGameError ? questions[state.progress.numberQuestion] : state.gameErrors[state.progress.numberQuestion]} t={t} />
            <GameStatistics seconds={state.time.seconds} dispatch={dispatch} questions={!state.flags.isGameError ? questions.length : state.gameErrors.length}
                numberQuestion={state.progress.numberQuestion + 1} isGameError={state.flags.isGameError} t={t}
                isCorrect={state.flags.isCorrect} isIncorrect={state.flags.isIncorrect} isFinish={state.flags.isFinish} isPreFinish={state.flags.isPreFinish}
                isHelped={state.flags.isHelped} helps={helps} changeHelp={changeHelp} exit={setIsExit}
            />
            {
                isExit && <ShowExit continueHome={continueHome} setIsExit={setIsExit} t={t} />
            }
            {
                (state.flags.isCorrect || state.flags.isIncorrect) ?
                    <Answer answer={state.flags.isCorrect} correctAnswer={!state.flags.isGameError ? questions[state.progress.numberQuestion].answer : state.gameErrors[state.progress.numberQuestion].answer} continueGame={continueGame} t={t} />
                    :
                    <Options options={!state.flags.isGameError ? questions[state.progress.numberQuestion].options! : state.gameErrors[state.progress.numberQuestion].options!} nextQuestion={nextQuestion} isHelped={state.flags.isHelped} optionsHelped={optionsHelped} t={t} />
            }
            {
                state.flags.isPreFinish && <PreFinish preFinish={preFinish} t={t} />
            }
            {
                state.flags.isFinish && <Finish
                    seconds={state.time.seconds}
                    corrects={state.progress.corrects}
                    questions={!state.flags.isGameError ? questions.length : state.gameErrors.length}
                    isRecompensadoLoaded={isRewardedLoaded || rewarded.loaded}
                    showErrors={showErrors}
                    continueHome={continueHome}
                    isGameError={state.flags.isGameError}
                    isAdd={state.flags.isAdds}
                    changeHelp={changeHelp}
                    isConnection={route.params.isConnection}
                    isConnectionPlaying={isConnectionPlaying}
                    t={t}
                    earnedPoints={earnedPoints}
                    user={user}
                    isNewRecord={isNewRecord}
                />
            }
        </Container>
    )
}

export default Playing