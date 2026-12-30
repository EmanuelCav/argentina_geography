import { useMemo, useState } from "react";
import { useWindowDimensions, View, Text } from "react-native";
import { AntDesign } from "@expo/vector-icons";

import { categoriesStyle } from "../../styles/categories.styles";

import { ShowCategoriesPropsType } from "../../types/categories.types";

import Category from "./components/Category";

const PAGE_SIZE = 8;

const ShowCategories = ({
    categories,
    topicsSelected,
    t,
    handleTopicSelect,
    isConnection
}: ShowCategoriesPropsType) => {

    const [page, setPage] = useState(0);

    const { height } = useWindowDimensions();
    const selectedCount = useMemo(() => topicsSelected.length, [topicsSelected.length])

    const topics = useMemo(() => {
        if (!isConnection) {
            return categories.filter((c) => !c.isImage)
        }

        return categories

    }, [isConnection])

    const totalPages = Math.ceil(topics.length / PAGE_SIZE);
    const start = page * PAGE_SIZE;

    const left = () => {
        setPage(prev => Math.max(0, prev - 1));
    };

    const right = () => {
        setPage(prev => Math.min(totalPages - 1, prev + 1));
    };

    return (
        <View style={categoriesStyle.containerShowCategories}>
            <Text style={categoriesStyle.textAmountTopics}>
                {t("amount_topics")}: {selectedCount}
            </Text>

            <View style={categoriesStyle.containShowCategories}>
                {topics.slice(start, start + PAGE_SIZE).map(category => (
                    <Category
                        key={category.category}
                        category={category}
                        isSelected={topicsSelected.some(
                            topic => topic.category === category.category
                        )}
                        topicsSelected={topicsSelected}
                        handleTopicSelect={handleTopicSelect}
                        checkboxPadding={height / 92.5}
                        t={t}
                    />
                ))}
            </View>

            <View style={categoriesStyle.containerActionCategories}>
                <AntDesign
                    name="caret-left"
                    color={page === 0 ? "#88ccd1" : "#00ACC1"}
                    size={height / 28}
                    onPress={left}
                />

                <Text style={categoriesStyle.categoryTextAction}>
                    {page + 1}/{totalPages}
                </Text>

                <AntDesign
                    name="caret-right"
                    color={page >= totalPages - 1 ? "#88ccd1" : "#00ACC1"}
                    size={height / 28}
                    onPress={right}
                />
            </View>
        </View>
    );
};

export default ShowCategories;