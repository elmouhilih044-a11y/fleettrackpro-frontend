export function clearPrivateCache(queryClient) {
  queryClient.cancelQueries({ queryKey: ["private"] })
  queryClient.removeQueries({ queryKey: ["private"] })
}