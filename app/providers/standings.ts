import {
    collection,
    getDocs,
    limit,
    orderBy,
    query,
    where,
    QueryConstraint
} from "firebase/firestore"

import { db } from "./firebase"

import { RankingLocationItem, RankingUserItem } from "../interface/User"
import { LocationField, RankingPeriod } from "../types/standings.types"

import { getLocalDateKey } from "./playGame"

export const fetchTopRanking = async (
    period: RankingPeriod,
    maxUsers: number = 1000
): Promise<RankingUserItem[]> => {
    const usersRef = collection(db, "users")
    const constraints: QueryConstraint[] = []

    const todayKey = getLocalDateKey()
    const monthKey = todayKey.slice(0, 7)

    if (period === "total") {
        constraints.push(where("score", ">", 0))
        constraints.push(orderBy("score", "desc"))
    } else if (period === "month") {
        constraints.push(where("monthly_points", ">", 0))
        constraints.push(orderBy("monthly_points", "desc"))
    } else if (period === "today") {
        constraints.push(where("daily_points", ">", 0))
        constraints.push(orderBy("daily_points", "desc"))
    }

    constraints.push(limit(maxUsers))

    const q = query(usersRef, ...constraints)
    const snapshot = await getDocs(q)

    return snapshot.docs
        .map((docSnap) => {
            const raw = docSnap.data()
            const isSameDay = raw.last_played_date === todayKey
            const isSameMonth = raw.last_played_month === monthKey

            return {
                id: docSnap.id,
                uid: docSnap.id,
                username: raw.username,
                record: raw.record,
                score: raw.score ?? 0,
                daily_points: isSameDay ? (raw.daily_points ?? 0) : 0,
                monthly_points: isSameMonth ? (raw.monthly_points ?? 0) : 0,
                last_played_date: raw.last_played_date ?? null,
                last_played_month: raw.last_played_month ?? null,
                main_location: raw.main_location ?? null,
                secondary_location: raw.secondary_location ?? null
            }
        })
        .filter((item) => {
            if (period === "today") return item.daily_points > 0
            if (period === "month") return item.monthly_points > 0
            return item.score > 0
        })
}

export const groupRankingByLocation = (
    users: RankingUserItem[],
    period: RankingPeriod,
    locationField: LocationField = "main_location"
): RankingLocationItem[] => {
    const grouped = new Map<string, RankingLocationItem>()

    for (const user of users) {
        const locationValue = user[locationField]
        if (!locationValue) continue

        const points =
            period === "today"
                ? user.daily_points
                : period === "month"
                    ? user.monthly_points
                    : user.score

        if (!points || points <= 0) continue

        const current = grouped.get(locationValue)

        if (current) {
            current.points += points
            current.users_count += 1
        } else {
            grouped.set(locationValue, {
                main_location: locationValue,
                points,
                users_count: 1
            })
        }
    }

    return Array.from(grouped.values()).sort((a, b) => b.points - a.points)
}