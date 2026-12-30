import { CooldownTime } from "../interface/User"

const COOLDOWN_MS = 3 * 24 * 60 * 60 * 1000

export const getCooldownFromMs = (savedMs: string | null): CooldownTime | null => {
  if (!savedMs) return null

  const lastMs = Number(savedMs)
  if (Number.isNaN(lastMs)) return null

  const remainingMs = COOLDOWN_MS - (Date.now() - lastMs)
  if (remainingMs <= 0) return null

  const totalHours = Math.ceil(remainingMs / (1000 * 60 * 60))
  const days = Math.floor(totalHours / 24)
  const hours = totalHours % 24

  return { days, hours }
}
