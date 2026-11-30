import { privateKeys } from "../../shared/queryKeys"
import { fetchTrips, fetchTrip, fetchMyTrips, fetchMyTrip } from "./tripsApi"

export function tripListQuery(scope, token) {
  return {
    queryKey: privateKeys(scope).trips.list(),
    queryFn: ({ signal }) => fetchTrips(token, signal),
    enabled: Boolean(token),
  }
}

export function tripDetailQuery(scope, token, id) {
  return {
    queryKey: privateKeys(scope).trips.detail(id),
    queryFn: ({ signal }) => fetchTrip(token, id, signal),
    enabled: Boolean(token && id),
  }
}

export function myTripListQuery(scope, token) {
  return {
    queryKey: privateKeys(scope).myTrips.list(),
    queryFn: ({ signal }) => fetchMyTrips(token, signal),
    enabled: Boolean(token),
  }
}

export function myTripDetailQuery(scope, token, id) {
  return {
    queryKey: privateKeys(scope).myTrips.detail(id),
    queryFn: ({ signal }) => fetchMyTrip(token, id, signal),
    enabled: Boolean(token && id),
  }
}