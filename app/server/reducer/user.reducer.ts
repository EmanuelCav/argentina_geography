import { Reducer } from "react";

import { IUser } from "../../interface/User";
import { Action } from "../../types/props.types";

import { UPDATE_OPTIONS, INITIALIZE_STATE, CHANGE_HELPS, PAYMENT, RECORD_TOPIC_ANSWER, SET_HELPS } from "../constants/user.const";

const userReducer: Reducer<IUser, Action> = (state: IUser, action: Action) => {

    switch (action.type) {
        case INITIALIZE_STATE:
            return action.payload;

        case UPDATE_OPTIONS:
            return {
                ...state,
                amountOptions: action.payload.amountOptions,
                amountQuestions: action.payload.amountQuestions
            }

        case RECORD_TOPIC_ANSWER: {
            const { category, isCorrect, isImage = false } = action.payload;
            const currentTopics = state.categories ?? [];

            const exists = currentTopics.some(
                (t) => t.category === category
            );

            if (!exists) {
                return {
                    ...state,
                    categories: [
                        ...currentTopics,
                        {
                            category,
                            questions: 1,
                            corrects: isCorrect ? 1 : 0,
                            isImage
                        }
                    ]
                };
            }

            return {
                ...state,
                categories: currentTopics.map((t) =>
                    t.category === category
                        ? {
                            ...t,
                            questions: t.questions + 1,
                            corrects: t.corrects + (isCorrect ? 1 : 0)
                        }
                        : t
                )
            };
        }

        case CHANGE_HELPS:
            return {
                ...state,
                helps: state.helps + action.payload
            }

        case SET_HELPS:
            return {
                ...state,
                helps: action.payload
            }

        case PAYMENT:
            return {
                ...state,
                helps: state.helps + action.payload.quantity,
                isAdd: action.payload.isAdd
            }

        default:
            return state;
    }

}

export default userReducer