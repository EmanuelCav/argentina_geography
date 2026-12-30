import { memo, useCallback } from 'react'
import { Text, TouchableOpacity } from 'react-native'

import { SecondaryLocationPropsType } from '../../../types/profileEdit.types'

import { profileEditStyles } from '../../../styles/profileEdit.styles'

const SecondaryLocation = memo(({ province, isSelected, onSelect }: SecondaryLocationPropsType) => {

    const handlePress = useCallback(() => {
        onSelect(province)
    }, [province, onSelect])

    return (
        <TouchableOpacity
            style={[
                profileEditStyles.modalItem,
                isSelected && profileEditStyles.modalItemSelected
            ]}
            onPress={handlePress}
            activeOpacity={0.7}
        >
            <Text style={profileEditStyles.modalItemText}>{province}</Text>
        </TouchableOpacity>
    )
})

export default SecondaryLocation