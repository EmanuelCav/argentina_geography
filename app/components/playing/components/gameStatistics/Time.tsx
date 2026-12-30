import { memo, useEffect, useMemo } from 'react'
import { Text } from 'react-native'

import { TimePropsType } from '../../../../types/game.types'

import { playingStyles } from '../../../../styles/playing.styles'

import { RUN_TIME } from '../../../../server/constants/playing.const'

import { formatTime } from '../../../../helper/playing'

const Time = memo(({ seconds, dispatch, isFinish, isPreFinish }: TimePropsType) => {

    useEffect(() => {
        if (isFinish || isPreFinish) return

        const interval = setInterval(() => {
            dispatch({ type: RUN_TIME })
        }, 1000)

        return () => clearInterval(interval)
    }, [dispatch, isFinish, isPreFinish])

    const formattedTime = useMemo(() => {
        const total = seconds

        return formatTime(total)
    }, [seconds])

    return (
        <Text style={playingStyles.textGameStatistics}>
            {formattedTime}
        </Text>
    )
})

export default Time