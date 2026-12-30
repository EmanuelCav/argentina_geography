import { runTransaction, doc, serverTimestamp } from "firebase/firestore"
import { auth, db } from "./firebase"

import { ICategory, ISessionTopicAnswer, SaveCompletedGameResult } from "../interface/Game"

export const upsertTopicStat = (
  currentTopics: ICategory[] = [],
  payload: {
    category: string;
    isCorrect: boolean;
    isImage?: boolean;
  }
): ICategory[] => {
  const { category, isCorrect, isImage = false } = payload;

  const exists = currentTopics.some(
    (t) => t.category === category
  );

  if (!exists) {
    return [
      ...currentTopics,
      {
        category,
        questions: 1,
        corrects: isCorrect ? 1 : 0,
        isImage
      }
    ];
  }

  return currentTopics.map((t) =>
    t.category === category
      ? {
        ...t,
        questions: t.questions + 1,
        corrects: t.corrects + (isCorrect ? 1 : 0)
      }
      : t
  );
};

export const getLocalDateKey = (date: Date = new Date()): string => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

const getYesterdayDateKey = (): string => {
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  return getLocalDateKey(yesterday)
}

export const saveCompletedGameToUser = async (
  earnedPoints: number,
  sessionAnswers: ISessionTopicAnswer[]
): Promise<SaveCompletedGameResult> => {
  const currentUser = auth.currentUser
  if (!currentUser) return { isNewRecord: false }
  if (earnedPoints <= 0 && sessionAnswers.length === 0) {
    return { isNewRecord: false }
  }

  const userRef = doc(db, "users", currentUser.uid)
  let isNewRecord = false

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(userRef)
    if (!snap.exists()) return

    const data = snap.data()

    let updatedTopics: ICategory[] = data.topics ?? []

    for (const answer of sessionAnswers) {
      updatedTopics = upsertTopicStat(updatedTopics, answer)
    }

    const todayKey = getLocalDateKey()
    const yesterdayKey = getYesterdayDateKey()
    const monthKey = todayKey.slice(0, 7)

    const prevScore: number = data.score ?? 0
    const prevRecord: number = data.record ?? 0
    const prevDailyPoints: number = data.daily_points ?? 0
    const prevMonthlyPoints: number = data.monthly_points ?? 0
    const prevStreak: number = data.streak_days ?? 0
    const lastPlayedDate: string | null = data.last_played_date ?? null
    const lastPlayedMonth: string | null = data.last_played_month ?? null

    let newScore = prevScore
    let newRecord = prevRecord
    let newDailyPoints = prevDailyPoints
    let newMonthlyPoints = prevMonthlyPoints
    let newStreak = prevStreak
    let newLastPlayedDate = lastPlayedDate
    let newLastPlayedMonth = lastPlayedMonth

    if (earnedPoints > 0) {
      if (lastPlayedDate === todayKey) {
        newDailyPoints = prevDailyPoints + earnedPoints
        newStreak = prevStreak > 0 ? prevStreak : 1
      } else if (lastPlayedDate === yesterdayKey) {
        newDailyPoints = earnedPoints
        newStreak = prevStreak + 1
      } else {
        newDailyPoints = earnedPoints
        newStreak = 1
      }

      newMonthlyPoints =
        lastPlayedMonth === monthKey
          ? prevMonthlyPoints + earnedPoints
          : earnedPoints

      newScore = prevScore + earnedPoints

      if (earnedPoints > prevRecord) {
        newRecord = earnedPoints
        isNewRecord = true
      }

      newLastPlayedDate = todayKey
      newLastPlayedMonth = monthKey
    }

    transaction.update(userRef, {
      topics: updatedTopics,
      score: newScore,
      record: newRecord,
      daily_points: newDailyPoints,
      monthly_points: newMonthlyPoints,
      streak_days: newStreak,
      last_played_date: newLastPlayedDate,
      last_played_month: newLastPlayedMonth,
      updated_at: serverTimestamp()
    })
  })

  return { isNewRecord }
}

export const addHelpsToUser = async (amount: number): Promise<boolean> => {
  const currentUser = auth.currentUser;
  if (!currentUser || amount === 0) return false;

  const userRef = doc(db, "users", currentUser.uid);

  await runTransaction(db, async (tx) => {
    const snap = await tx.get(userRef);
    if (!snap.exists()) return;

    const currentHelps: number = snap.data().helps ?? 3;
    const nextHelps = Math.max(0, currentHelps + amount);

    tx.update(userRef, {
      helps: nextHelps,
      updated_at: serverTimestamp(),
    });
  });

  return true;
};