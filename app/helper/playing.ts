import { IQuestion } from "../interface/Game";

import { shuffle } from "./game";

export const helpsOptions = (question: IQuestion, amountOptions: number): string[] => {

    const optionsFiltered = shuffle(question.options!.filter(o => o !== question.answer)).slice(0, amountOptions / 2)

    return optionsFiltered

}

export const formatTime = (totalSeconds: number) => {

    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export const calculateGamePoints = (corrects: number, totalQuestions: number, amountOptions: number, seconds: number, topicsCount: number): number => {

    if (corrects <= 0) return 0

    const OPTIONS_MULTIPLIER: Record<number, number> = {
        2: 0.8,
        4: 1.0,
        6: 1.12,
        8: 1.25
    }

    const safeQuestions = Math.max(1, totalQuestions)
    const safeCorrects = Math.min(corrects, safeQuestions)
    const safeSeconds = Math.max(0, seconds)
    const safeTopics = Math.max(1, topicsCount)

    const basePoints = safeCorrects * 4.5
    const accuracy = safeCorrects / safeQuestions

    const optionMultiplier = OPTIONS_MULTIPLIER[amountOptions] ?? 1.0

    const avgSecondsPerQuestion = safeSeconds / safeQuestions
    const minAvgSeconds = 4
    const maxAvgSeconds = 20

    const rawSpeedFactor =
        (maxAvgSeconds - avgSecondsPerQuestion) / (maxAvgSeconds - minAvgSeconds)
    const clampedSpeedFactor = Math.max(0, Math.min(1, rawSpeedFactor))
    const speedBonus = 8 * clampedSpeedFactor * accuracy

    const topicFactor = Math.min(1, (safeTopics - 1) / 9)
    const topicsBonus = 8 * topicFactor * accuracy

    const totalPoints = Math.round(basePoints * optionMultiplier + speedBonus + topicsBonus)

    return Math.max(1, totalPoints)
}