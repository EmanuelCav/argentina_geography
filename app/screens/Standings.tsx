import { useCallback, useEffect, useMemo, useState } from "react"

import Container from "../components/components/Container"
import ButtonAccept from "../components/components/ButtonAccept"
import Ranking, { PAGE_SIZE } from "../components/standings/Ranking"
import DateRankingTabs from "../components/standings/DateRankingTabs"
import HeaderStandings from "../components/standings/HeaderStandings"
import LoadingSplash from "../components/response/LoadingSplash"
import LocationRanking from "../components/standings/LocationRanking"

import { RankingUserItem } from "../interface/User"
import { StackNavigation } from "../types/props.types"
import { LocationField, RankingPeriod, RankingViewMode } from "../types/standings.types"

import { useLanguage } from "../hooks/useLanguage"
import { useAuth } from "../hooks/useAuth"

import { fetchTopRanking, groupRankingByLocation } from "../providers/standings"

const StandingsScreen = ({ navigation }: { navigation: StackNavigation }) => {

  const [loading, setLoading] = useState<boolean>(true)
  const [activeTab, setActiveTab] = useState<RankingPeriod>("total")
  const [allUsers, setAllUsers] = useState<RankingUserItem[]>([])
  const [page, setPage] = useState<number>(0)
  const [viewMode, setViewMode] = useState<RankingViewMode>("users")

  const { t } = useLanguage()
  const { user, loading: loadingUser } = useAuth()

  useEffect(() => {
    let mounted = true

    const loadRanking = async () => {
      setLoading(true)
      try {
        const data = await fetchTopRanking(activeTab, 1000)
        if (mounted) {
          setAllUsers(data)
          setPage(0)
        }
      } catch (error) {
        console.log("Error loading ranking:", error)
        if (mounted) {
          setAllUsers([])
          setPage(0)
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadRanking()

    return () => {
      mounted = false
    }
  }, [activeTab])

  const VIEW_CYCLE: RankingViewMode[] = [
    "users",
    "main_location",
    "secondary_location",
  ]

  const userPosition = useMemo(() => {
    if (!user) return null
    const index = allUsers.findIndex(
      (item) => (item.uid || item.id) === user.uid
    )
    return index >= 0 ? index + 1 : null
  }, [allUsers, user])

  const handleCycleViewMode = useCallback(() => {
    setViewMode((prev) => {
      const nextIndex = (VIEW_CYCLE.indexOf(prev) + 1) % VIEW_CYCLE.length
      return VIEW_CYCLE[nextIndex]
    })
    setPage(0)
  }, [])

  const locationsRanking = useMemo(() => {
    if (viewMode === "users") return []
    const field: LocationField =
      viewMode === "secondary_location" ? "secondary_location" : "main_location"
    return groupRankingByLocation(allUsers, activeTab, field)
  }, [allUsers, activeTab, viewMode])

  const activeLength =
    viewMode === "users" ? allUsers.length : locationsRanking.length
  const totalPages = Math.ceil(activeLength / PAGE_SIZE)

  const paginatedUsers = useMemo(() => {
    const start = page * PAGE_SIZE
    return allUsers.slice(start, start + PAGE_SIZE)
  }, [allUsers, page])

  const paginatedLocations = useMemo(() => {
    const start = page * PAGE_SIZE
    return locationsRanking.slice(start, start + PAGE_SIZE)
  }, [locationsRanking, page])

  const handleSelectTab = useCallback((tab: RankingPeriod) => {
    setActiveTab(tab)
  }, [])

  const handlePrevPage = useCallback(() => {
    setPage((prev) => Math.max(0, prev - 1))
  }, [])

  const handleNextPage = useCallback(() => {
    setPage((prev) => Math.min(Math.max(0, totalPages - 1), prev + 1))
  }, [totalPages])

  const handleFirstPage = useCallback(() => {
    setPage(0)
  }, [])

  const handleLastPage = useCallback(() => {
    setPage(Math.max(0, totalPages - 1))
  }, [totalPages])

  const handleSelectUser = useCallback(
    (selectedUser: RankingUserItem) => {

      const userId = selectedUser.uid || selectedUser.id

      if (!userId) return

      navigation.navigate("ProfileUser", {
        userId,
        initialUser: selectedUser
      })
    },
    [navigation]
  )

  if (loading || loadingUser) return <LoadingSplash />

  return (
    <Container>
      <HeaderStandings
        userPosition={userPosition}
        viewMode={viewMode}
        onCycleViewMode={handleCycleViewMode}
        t={t}
      />
      <DateRankingTabs activeTab={activeTab} onSelectTab={handleSelectTab} t={t} />
      {viewMode === "users" ? (
        <Ranking
          t={t}
          usersRanking={paginatedUsers}
          page={page}
          totalPages={totalPages}
          period={activeTab}
          currentUserId={user?.uid ?? null}
          onFirstPage={handleFirstPage}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          onLastPage={handleLastPage}
          handleSelectUser={handleSelectUser}
        />
      ) : (
        <LocationRanking
          t={t}
          locationsRanking={paginatedLocations}
          page={page}
          totalPages={totalPages}
          viewMode={viewMode}
          onFirstPage={handleFirstPage}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          onLastPage={handleLastPage}
        />
      )}
      <ButtonAccept
        text={t("return")}
        handlePress={() => navigation.goBack()}
        disabled={false}
        loading={false}
      />
    </Container>
  )
}

export default StandingsScreen