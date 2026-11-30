export function privateKeys(scope) {
  const root = ["private", scope]
  return {
    trips: {
      all: [...root, "trips"],
      list: () => [...root, "trips", "list"],
      detail: (id) => [...root, "trips", "detail", id],
    },
    myTrips: {
      all: [...root, "myTrips"],
      list: () => [...root, "myTrips", "list"],
      detail: (id) => [...root, "myTrips", "detail", id],
    },
  }
}