import { RankingLocationItem, RankingUserItem } from "../interface/User";

export type RankingPeriod = "total" | "month" | "today"
export type RankingViewMode = "users" | "main_location" | "secondary_location"
export type LocationField = "main_location" | "secondary_location"

export type HeaderStandingsPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    userPosition: number | null;
    viewMode: RankingViewMode;
    onCycleViewMode: () => void
}

export type DateRankingTabsPropsType = {
    activeTab: RankingPeriod;
    onSelectTab: (tab: RankingPeriod) => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type RankingPropsType = {
    usersRanking: RankingUserItem[];
    page: number;
    totalPages: number;
    period: RankingPeriod;
    currentUserId?: string | null;
    onFirstPage: () => void;
    onLastPage: () => void;
    onPrevPage: () => void;
    onNextPage: () => void;
    t: (scope: string, options?: Record<string, any>) => string;
    handleSelectUser: (selectedUser: RankingUserItem) => void;
}

export type ArrowPaginationPropsType = {
    canGoFirst: boolean;
    canGoPrev: boolean;
    canGoNext: boolean;
    canGoLast: boolean;
    totalPages: number;
    page: number;
    onFirstPage: () => void;
    onLastPage: () => void;
    onPrevPage: () => void;
    onNextPage: () => void;
}

export type RankingUserPropsType = {
    item: RankingUserItem;
    rankNumber: number;
    points: number;
    isCurrentUser?: boolean;
    onPress: (user: RankingUserItem) => void;
}

export type LocationRankingPropsType = {
    locationsRanking: RankingLocationItem[];
    page: number;
    totalPages: number;
    viewMode: Exclude<RankingViewMode, "users">;
    onFirstPage: () => void;
    onPrevPage: () => void;
    onNextPage: () => void;
    onLastPage: () => void;
    t: (key: string) => string;
}

export type RankingLocationPropsType = {
    item: RankingLocationItem;
    rankNumber: number;
    showFlag: boolean;
}