import { ICategory } from "../interface/Game";

export type ShowCategoriesPropsType = {
    categories: ICategory[];
    topicsSelected: ICategory[];
    handleTopicSelect?: (topicSelected: ICategory) => void;
    t: (scope: string, options?: Record<string, any>) => string;
    isConnection: boolean;
}

export type ActionsCategoriesPropsType = {
    categoryAllAction?: (isSelect: boolean) => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type CategoryPropsType = {
    category: ICategory;
    handleTopicSelect?: (topicSelected: ICategory) => void;
    t: (scope: string, options?: Record<string, any>) => string;
    topicsSelected: ICategory[];
    isSelected: boolean;
    checkboxPadding: number;
}

export type ActionCategoryPropsType = {
    text: string;
    isSelect: boolean;
    changeAllCategory: (isSelect: boolean) => void;
}