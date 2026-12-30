import { Product } from "expo-iap";

export type MenuStorePropsType = {
    handleBuy: (productId: Product) => void;
    elements: Product[];
    isAdd: boolean;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type ElementStorePropsType = {
    handleBuy: (productId: Product) => void;
    element: Product;
    index: number;
    isAdd: boolean;
    t: (scope: string, options?: Record<string, any>) => string;
}