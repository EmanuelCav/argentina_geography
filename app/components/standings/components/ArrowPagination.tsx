import { Text, TouchableOpacity, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"

import { standingsStyles } from "../../../styles/standings.styles"

import { ArrowPaginationPropsType } from "../../../types/standings.types"

const ArrowPagination = ({ canGoFirst, canGoLast, canGoNext, canGoPrev, onFirstPage, onPrevPage, onLastPage, onNextPage, page, totalPages }: ArrowPaginationPropsType) => {
    return (
        <View style={standingsStyles.paginationBar}>
            <TouchableOpacity
                onPress={onFirstPage}
                disabled={!canGoFirst}
                style={[standingsStyles.arrowBtn, !canGoFirst && standingsStyles.arrowDisabled]}
                activeOpacity={0.7}
            >
                <Ionicons
                    name="play-skip-back"
                    size={18}
                    color={canGoFirst ? "#FFFFFF" : "#568389"}
                />
            </TouchableOpacity>

            <TouchableOpacity
                onPress={onPrevPage}
                disabled={!canGoPrev}
                style={[standingsStyles.arrowBtn, !canGoPrev && standingsStyles.arrowDisabled]}
                activeOpacity={0.7}
            >
                <Ionicons
                    name="chevron-back"
                    size={22}
                    color={canGoPrev ? "#FFFFFF" : "#568389"}
                />
            </TouchableOpacity>

            <Text style={standingsStyles.pageText}>
                {page + 1} / {totalPages}
            </Text>

            <TouchableOpacity
                onPress={onNextPage}
                disabled={!canGoNext}
                style={[standingsStyles.arrowBtn, !canGoNext && standingsStyles.arrowDisabled]}
                activeOpacity={0.7}
            >
                <Ionicons
                    name="chevron-forward"
                    size={22}
                    color={canGoNext ? "#FFFFFF" : "#568389"}
                />
            </TouchableOpacity>

            <TouchableOpacity
                onPress={onLastPage}
                disabled={!canGoLast}
                style={[standingsStyles.arrowBtn, !canGoLast && standingsStyles.arrowDisabled]}
                activeOpacity={0.7}
            >
                <Ionicons
                    name="play-skip-forward"
                    size={18}
                    color={canGoLast ? "#FFFFFF" : "#568389"}
                />
            </TouchableOpacity>
        </View>
    )
}

export default ArrowPagination