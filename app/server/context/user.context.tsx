import { ReactNode, createContext, useCallback, useEffect, useReducer, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EXPO_STORAGE } from '@env';
import * as RNIap from "expo-iap";

import { IOptionUser, IPayment, IUser } from '../../interface/User'
import { HelpType, StackNavigation } from '../../types/props.types'
import { ICategory } from '../../interface/Game';

import { initialUserState } from '../value/user.value'
import { CHANGE_HELPS, INITIALIZE_STATE, PAYMENT, SET_HELPS, UPDATE_OPTIONS, RECORD_TOPIC_ANSWER } from '../constants/user.const'
import userReducer from '../reducer/user.reducer'

import { allTopics } from '../../utils/topics';

export const UserContext = createContext<IUser>(initialUserState)

const UserGlobalContext = ({ children }: { children: ReactNode }) => {

    const [state, dispatch] = useReducer(userReducer, initialUserState)
    const [isInitialized, setIsInitialized] = useState<boolean>(false)
    const [isFirstStart, setIsFirstStart] = useState<boolean>(false)
    const [isReviewed, setIsReviewed] = useState<boolean>(true)
    const [topicsSelected, setTopicsSelected] = useState<ICategory[]>([])

    useEffect(() => {
        const initializeState = async () => {
            const storedState = await AsyncStorage.getItem(`${EXPO_STORAGE}`);
            if (storedState) {
                dispatch({ type: INITIALIZE_STATE, payload: JSON.parse(storedState) });
            }
            setIsInitialized(true);
        };

        initializeState();
    }, []);

    useEffect(() => {
        if (isInitialized) {
            const persistState = async () => {
                await AsyncStorage.setItem(`${EXPO_STORAGE}`, JSON.stringify(state));
            };
            persistState();
        }
    }, [state, isInitialized]);

    useEffect(() => {

        if (!isInitialized) return;

        const restorePurchases = async () => {

            try {

                await RNIap.initConnection();

                const purchases = await RNIap.getAvailablePurchases();

                const hasRemoveAds = purchases.some(
                    p => p.productId === "geo_ar_quitadds"
                );

                dispatch({
                    type: PAYMENT,
                    payload: {
                        isAdd: !hasRemoveAds,
                        quantity: 0
                    }
                });

            } catch (error) {
                console.log("Restore purchases error:", error);
            }
        }

        restorePurchases()

    }, [isInitialized])

    const handleTopicSelect = useCallback((topicSelected: ICategory) => {
        setTopicsSelected(prev => {
            const exists = prev.some(
                topic => topic.category === topicSelected.category
            );

            return exists
                ? prev.filter(topic => topic.category !== topicSelected.category)
                : [...prev, topicSelected];
        });
    }, []);

    const optionsAction = (optionData: IOptionUser, navigation: StackNavigation) => {

        try {

            dispatch({
                type: UPDATE_OPTIONS,
                payload: {
                    amountQuestions: optionData.amountQuestions,
                    amountOptions: optionData.amountOptions,
                }
            })

            navigation.goBack()

        } catch (error) {
            console.log(error);
        }

    }

    const helpsAction = (type: HelpType) => {

        if (type === 'help') {
            dispatch({
                type: CHANGE_HELPS,
                payload: -1
            })
        } else {
            dispatch({
                type: CHANGE_HELPS,
                payload: 2
            })
        }

    }

    const setHelpsAction = (data: number) => {

        dispatch({
            type: SET_HELPS,
            payload: data
        })

    }

    const paymentAction = (data: IPayment) => {

        dispatch({
            type: PAYMENT,
            payload: data
        })

    }

    const recordTopicAnswer = useCallback(
        (category: string, isCorrect: boolean, isImage: boolean = false) => {
            try {
                dispatch({
                    type: RECORD_TOPIC_ANSWER,
                    payload: { category, isCorrect, isImage }
                });
            } catch (error) {
                console.log(error);
            }
        },
        []
    )

    const categoryAllAction = useCallback((isSelect: boolean) => {
        if (isSelect) {
            setTopicsSelected(allTopics);
        } else {
            setTopicsSelected([]);
        }
    }, []);

    return (
        <UserContext.Provider value={{
            ...state, optionsAction, helpsAction, paymentAction, handleTopicSelect, categoryAllAction,
            isFirstStart, setIsFirstStart, isReviewed, setIsReviewed, topicsSelected, setHelpsAction, recordTopicAnswer
        }}>
            {children}
        </UserContext.Provider>
    )

}

export default UserGlobalContext