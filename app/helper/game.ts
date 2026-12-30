import { ICategory, IQuestion } from "../interface/Game"

export const generateGame = (questions: IQuestion[], allQuestions: IQuestion[], amountOptions: number): IQuestion[] => {

    for (let i = 0; i < questions.length; i++) {

        const options: IQuestion[] = shuffle(allQuestions.filter(q => (q.category === questions[i].category) && (q.answer !== questions[i].answer)))

        let answersOptions: string[] = []

        for (let j = 0; j < options.length; j++) {
            answersOptions.push(options[j].answer)
        }

        const optionsQuestion: string[] = [...new Set([...answersOptions])]
        const optionRandom = Math.floor(Math.random() * amountOptions)

        for (let j = 0; j < amountOptions; j++) {

            if (j === optionRandom) {
                questions[i].options!.push(questions[i].answer)
            } else {
                questions[i].options!.push(optionsQuestion[j])
            }
        }

    }

    return questions

}

export const generateQuestions = (allQuestions: IQuestion[], categories: ICategory[], amountQuestions: number): IQuestion[] => {

    let availableQuestions: IQuestion[] = []

    for (const category of categories) {

        const filterQuestions = shuffle(
            allQuestions.filter(q =>
                q.category === category.category && q.isAnswer
            )
        )

        for (const question of filterQuestions) {
            availableQuestions.push({
                ...question,
                options: []
            })
        }
    }

    const questionsByCategory = new Map<string, IQuestion[]>()

    for (const question of availableQuestions) {

        if (!questionsByCategory.has(question.category)) {
            questionsByCategory.set(question.category, [])
        }

        questionsByCategory.get(question.category)!.push(question)
    }

    const categoryKeys = shuffle(
        Array.from(questionsByCategory.keys())
    )

    const selectedQuestions: IQuestion[] = []

    while (
        selectedQuestions.length < amountQuestions &&
        categoryKeys.some(category =>
            questionsByCategory.get(category)!.length > 0
        )
    ) {

        for (const category of categoryKeys) {

            if (selectedQuestions.length >= amountQuestions) break

            const questions = questionsByCategory.get(category)!

            if (questions.length > 0) {
                selectedQuestions.push(questions.pop()!)
            }
        }
    }

    if (selectedQuestions.length < amountQuestions) {

        const remaining = amountQuestions - selectedQuestions.length

        for (let i = 0; i < remaining; i++) {

            const randomQuestion = selectedQuestions[
                Math.floor(Math.random() * selectedQuestions.length)
            ]

            selectedQuestions.push({
                ...randomQuestion,
                options: []
            })
        }
    }

    return shuffle(selectedQuestions)
}

export const shuffle = (array: any[]): any[] => {
    let currentIndex = array.length, randomIndex;

    while (currentIndex > 0) {

        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
    }

    return array;
}