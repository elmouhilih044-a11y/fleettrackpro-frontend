import { request } from "../../api"

export function fetchTrips(token, signal) {
  return request("/trips", { token, signal })
}

export function fetchTrip(token, id, signal) {
  return request(`/trips/${id}`, { token, signal })
}

export function fetchMyTrips(token, signal) {
  return request("/my-trips", { token, signal })
}

export function fetchMyTrip(token, id, signal) {
  return request(`/my-trips/${id}`, { token, signal })
}