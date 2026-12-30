import { useCallback } from 'react'
import { FlatList, Modal, Pressable, Text } from 'react-native'

import MainLocation from './components/MainLocation'

import { CountryOption, SelectMainLocationPropsType } from '../../types/profileEdit.types'

import { profileEditStyles } from '../../styles/profileEdit.styles'

import { MAIN_LOCATION_PROFILE } from '../../utils/data'

const ITEM_HEIGHT = 44

const SelectMainLocation = ({ countryModalVisible, setCountryModalVisible, t, selectedCountry, handleSelectCountry }: SelectMainLocationPropsType) => {

    const keyExtractor = useCallback((item: CountryOption) => item.id, [])

    const getItemLayout = useCallback(
        (_: ArrayLike<CountryOption> | null | undefined, index: number) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index
        }),
        []
    )

    const renderItem = useCallback(
        ({ item }: { item: CountryOption }) => (
            <MainLocation
                main_location={item}
                isSelected={item.id === selectedCountry?.id}
                onSelect={handleSelectCountry}
                t={t}
            />
        ),
        [selectedCountry?.id, handleSelectCountry]
    )

    return (
        <Modal
            visible={countryModalVisible}
            transparent
            animationType="fade"
            onRequestClose={() => setCountryModalVisible(false)}
        >
            <Pressable
                style={profileEditStyles.modalBackdrop}
                onPress={() => setCountryModalVisible(false)}
            >
                <Pressable style={profileEditStyles.modalCard} onPress={() => { }}>
                    <Text style={profileEditStyles.modalTitle}>
                        {t("select_province")}
                    </Text>
                    <FlatList
                        data={MAIN_LOCATION_PROFILE}
                        keyExtractor={keyExtractor}
                        renderItem={renderItem}
                        getItemLayout={getItemLayout}
                        initialNumToRender={8}
                        maxToRenderPerBatch={10}
                        windowSize={5}
                        removeClippedSubviews={true}
                    />
                </Pressable>
            </Pressable>
        </Modal>
    )
}

export default SelectMainLocation
