import { Provider } from "react-redux"
import { QueryClientProvider } from "@tanstack/react-query"

function AppProviders({ store, queryClient, children }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </Provider>
  )
}

export default AppProviders