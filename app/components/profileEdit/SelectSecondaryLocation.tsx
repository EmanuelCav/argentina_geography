import { useCallback } from "react"
import { FlatList, Modal, Pressable, Text } from "react-native"

import SecondaryLocation from "./components/SecondaryLocation"

import { profileEditStyles } from "../../styles/profileEdit.styles"

import { SelectSecondaryLocationPropsType } from "../../types/profileEdit.types"

const ITEM_HEIGHT = 44

const SelectSecondaryLocation = ({ provinceModalVisible, setProvinceModalVisible, provinces, selectedProvince, setSelectedProvince, t }: SelectSecondaryLocationPropsType) => {

    const handleSelectProvince = useCallback(
        (province: string) => {
            setSelectedProvince(province)
            setProvinceModalVisible(false)
        },
        [setSelectedProvince, setProvinceModalVisible]
    )

    const keyExtractor = useCallback((item: string) => item, [])

    const getItemLayout = useCallback(
        (_: ArrayLike<string> | null | undefined, index: number) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index
        }),
        []
    )

    const renderItem = useCallback(
        ({ item }: { item: string }) => (
            <SecondaryLocation
                province={item}
                isSelected={item === selectedProvince}
                onSelect={handleSelectProvince}
            />
        ),
        [selectedProvince, handleSelectProvince]
    )

    return (
        <Modal
            visible={provinceModalVisible}
            transparent
            animationType="fade"
            onRequestClose={() => setProvinceModalVisible(false)}
        >
            <Pressable
                style={profileEditStyles.modalBackdrop}
                onPress={() => setProvinceModalVisible(false)}
            >
                <Pressable style={profileEditStyles.modalCard} onPress={() => { }}>
                    <Text style={profileEditStyles.modalTitle}>
                        {t("select_subdivision")}
                    </Text>
                    <FlatList
                        data={provinces}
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

export default SelectSecondaryLocation
