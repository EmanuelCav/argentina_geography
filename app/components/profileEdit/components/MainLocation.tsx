import { memo, useCallback } from 'react'
import { Image, Text, TouchableOpacity } from 'react-native'

import { MainLocationPropsType } from '../../../types/profileEdit.types'

import { profileEditStyles } from '../../../styles/profileEdit.styles'

const MainLocation = memo(({ main_location, isSelected, onSelect, t }: MainLocationPropsType) => {

    const handlePress = useCallback(() => {
        onSelect(main_location)
    }, [main_location, onSelect])

    return (
        <TouchableOpacity
            style={[
                profileEditStyles.modalItem,
                isSelected && profileEditStyles.modalItemSelected
            ]}
            onPress={handlePress}
            activeOpacity={0.7}
        >
            <Image
                source={main_location.flag}
                style={profileEditStyles.flagThumb}
                resizeMode="cover"
            />
            <Text style={profileEditStyles.modalItemText}>
                {t(main_location.name, { defaultValue: main_location.name })}
            </Text>
        </TouchableOpacity>
    )
})

export default MainLocation