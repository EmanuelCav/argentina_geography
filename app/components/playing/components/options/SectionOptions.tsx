import { memo } from 'react'
import { View } from 'react-native'

import Option from './Option'

import { playingStyles } from '../../../../styles/playing.styles'

import { SectionOptionsPropsTypes } from '../../../../types/game.types'

const SectionOptions = memo(({ options, nextQuestion, disabledSet, t }: SectionOptionsPropsTypes) => {
    return (
        <View style={playingStyles.containerSectionOptions}>
            {options.map((option: string) => (
                <Option
                    key={option}
                    option={option}
                    disabled={disabledSet ? disabledSet.has(option) : false}
                    nextQuestion={nextQuestion}
                    t={t}
                />
            ))}
        </View>
    )
})

export default SectionOptions