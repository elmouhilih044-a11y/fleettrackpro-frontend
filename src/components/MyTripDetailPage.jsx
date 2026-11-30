import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { myTripDetailQuery } from "../features/trips/tripQueries"
import { privateKeys } from "../shared/queryKeys"
import { queryStatus } from "../shared/queryStatus"
import { updateMyTripStatus, errorMessage } from "../api"
import ResourceState from "./ResourceState"
import { TRIP_STATUS_LABELS } from "../tripStatus"
import { formatDate } from "../format"

const NEXT_STATUS = {
  todo: { value: "in_progress", label: "Démarrer le trajet" },
  in_progress: { value: "completed", label: "Terminer le trajet" },
}

function MyTripDetailPage({ token, scope }) {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const query = useQuery(myTripDetailQuery(scope, token, id))
  const status = queryStatus(query)
  const trip = query.data
  const [actionError, setActionError] = useState("")

  const mutation = useMutation({
    mutationFn: (nextStatus) => updateMyTripStatus(token, id, nextStatus),
    onSuccess: () => {
      const keys = privateKeys(scope)
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.myTrips.all }),
        queryClient.invalidateQueries({ queryKey: keys.trips.all }),
      ])
    },
  })

  const next = status === "ready" ? NEXT_STATUS[trip.status] : undefined

  async function handleAdvance() {
    setActionError("")
    try {
      await mutation.mutateAsync(next.value)
    } catch (caught) {
      setActionError(errorMessage(caught))
    }
  }

  return (
    <div>
      <p>
        <Link to="/chauffeur/trajets">← Retour à mes trajets</Link>
      </p>
      <h2>Détail du trajet</h2>

      <ResourceState status={status} error={query.error} onRetry={() => query.refetch()} />

      {status === "ready" && (
        <div className="panel">
          <p>Départ : {trip.departureSite}</p>
          <p>Arrivée : {trip.arrivalSite}</p>
          <p>Marchandise : {trip.goods}</p>
          <p>
            Du {formatDate(trip.plannedStartDate)} au {formatDate(trip.plannedEndDate)}
          </p>
          <p>Statut : {TRIP_STATUS_LABELS[trip.status]}</p>

          {next && (
            <button onClick={handleAdvance} disabled={mutation.isPending}>
              {mutation.isPending ? "Envoi en cours..." : next.label}
            </button>
          )}
          {actionError && <p className="error" role="alert">{actionError}</p>}
        </div>
      )}
    </div>
  )
}

export default MyTripDetailPage