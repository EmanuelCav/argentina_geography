import { memo, useMemo } from 'react'
import { View } from 'react-native'

import SectionOptions from './components/options/SectionOptions'

import { OptionsPropsTypes } from '../../types/game.types'

import { playingStyles } from '../../styles/playing.styles'

const Options = memo(({ options, nextQuestion, optionsHelped, isHelped, t }: OptionsPropsTypes) => {

    const { firstHalf, secondHalf } = useMemo(() => {
        const mid = Math.ceil(options.length / 2)
        return {
            firstHalf: options.slice(0, mid),
            secondHalf: options.slice(mid),
        }
    }, [options])

    const disabledSet = useMemo(
        () => (isHelped ? new Set(optionsHelped) : null),
        [isHelped, optionsHelped]
    )

    return (
        <View style={playingStyles.containerOptions}>
            <SectionOptions
                options={firstHalf}
                nextQuestion={nextQuestion}
                disabledSet={disabledSet}
                t={t}
            />
            <SectionOptions
                options={secondHalf}
                nextQuestion={nextQuestion}
                disabledSet={disabledSet}
                t={t}
            />
        </View>
    )
})

export default Options