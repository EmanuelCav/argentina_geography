import { ReactNode, createContext, useReducer, useRef } from 'react'
import allQuestions from '../../../assets/questions.json';

import { StackNavigation } from '../../types/props.types'
import { ICategory, IGame, IQuestion } from '../../interface/Game'

import gameReducer from '../reducer/game.reducer'
import { initialGameState } from '../value/game.value'
import { GENERATE_GAME, LOADING } from '../constants/game.const'

import { generateGame, generateQuestions } from '../../helper/game'
import { prefetchImage } from '../../helper/image';

export const GameContext = createContext<IGame>(initialGameState)

const GameGlobalContext = ({ children }: { children: ReactNode }) => {

    const [state, dispatch] = useReducer(gameReducer, initialGameState)
    const questionsRef = useRef<IQuestion[]>(allQuestions)

    const gameAction = async (
        categories: ICategory[],
        amountQuestions: number,
        amountOptions: number,
        navigation: StackNavigation,
        isConnection: boolean,
    ) => {

        dispatch({ type: LOADING, payload: true });

        try {

            const questionsConnection = isConnection
                ? questionsRef.current
                : questionsRef.current.filter(q => !q.image);

            const questions = generateQuestions(
                questionsConnection,
                categories,
                amountQuestions
            );

            const game = generateGame(
                questions,
                questionsConnection,
                amountOptions
            );

            if (game[0]?.image) {
                await prefetchImage(game[0].image);
            }

            dispatch({ type: GENERATE_GAME, payload: game });

            navigation.replace('Playing', { isConnection });

        } catch (error) {

            console.log(error);
            navigation.replace('Home');

        } finally {
            dispatch({ type: LOADING, payload: false });
        }
    };

    return (
        <GameContext.Provider value={{ ...state, gameAction, dispatch }}>
            {children}
        </GameContext.Provider>
    )
}

export default GameGlobalContext