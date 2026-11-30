import { Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { tripListQuery } from "../features/trips/tripQueries"
import { queryStatus } from "../shared/queryStatus"
import ResourceState from "./ResourceState"
import { TRIP_STATUS_LABELS } from "../tripStatus"
import { formatDate, personName } from "../format"

function TripsListPage({ token, scope }) {
  const query = useQuery(tripListQuery(scope, token))
  const status = queryStatus(query)
  const trips = query.data

  return (
    <div>
      <h2>Trajets</h2>
      <p>
        <Link to="/admin/trajets/nouveau">+ Nouveau trajet</Link>
      </p>

      <ResourceState status={status} error={query.error} onRetry={() => query.refetch()} />

      {status === "ready" && query.isFetching && <p>Actualisation...</p>}

      {status === "ready" && trips.length === 0 && <p>Aucun trajet enregistré.</p>}

      {status === "ready" && (
        <ul className="list">
          {trips.map((trip) => (
            <li key={trip._id} className="panel">
              <p>
                <strong>{trip.departureSite} → {trip.arrivalSite}</strong>
              </p>
              <p>
                Du {formatDate(trip.plannedStartDate)} au {formatDate(trip.plannedEndDate)}
              </p>
              <p>Statut : {TRIP_STATUS_LABELS[trip.status]}</p>
              <p>Chauffeur : {personName(trip.driver)}</p>
              <Link to={`/admin/trajets/${trip._id}`}>Voir le détail</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TripsListPage