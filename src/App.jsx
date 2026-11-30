import { useEffect, useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { login, setUnauthorizedHandler } from "./api"
import { clearPrivateCache } from "./shared/clearPrivateCache"
import AppRoutes from "./AppRoutes"

function App() {
  const queryClient = useQueryClient()
  const [session, setSession] = useState(null)
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState("")

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearPrivateCache(queryClient)
      setSession(null)
      setLoginError("Session expirée. Veuillez vous reconnecter.")
    })
  }, [queryClient])

  async function handleLogin(email, password) {
    setLoginLoading(true)
    setLoginError("")
    try {
      const data = await login(email, password)
      clearPrivateCache(queryClient)
      const scope = `${data.user.id}:${crypto.randomUUID()}`
      setSession({ token: data.token, user: data.user, scope })
      return true
    } catch (error) {
      setLoginError(error.message)
      return false
    } finally {
      setLoginLoading(false)
    }
  }

  function handleLogout() {
    clearPrivateCache(queryClient)
    setSession(null)
    setLoginError("")
  }

  return (
    <AppRoutes
      session={session}
      onLogin={handleLogin}
      onLogout={handleLogout}
      loginLoading={loginLoading}
      loginError={loginError}
    />
  )
}

export default App