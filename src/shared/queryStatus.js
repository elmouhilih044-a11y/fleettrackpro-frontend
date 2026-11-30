export function queryStatus(query) {
  if (query.isPending) return "loading"
  if (query.isError) return "error"
  return "ready"
}