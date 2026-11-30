import { NavLink, Outlet } from "react-router-dom"
import AppShell from "./AppShell"
import DensityControl from "./DensityControl"

function AdminLayout({ user, onLogout }) {
  const items = [
    { to: "/admin", label: "Accueil", end: true },
    { to: "/admin/utilisateurs", label: "Utilisateurs" },
    { to: "/admin/camions", label: "Camions" },
    { to: "/admin/remorques", label: "Remorques" },
    { to: "/admin/trajets", label: "Trajets" },
  ]

  return (
        <AppShell user={user} onLogout={onLogout} headerExtra={<DensityControl />}>
      <div className="layout">
        <nav className="menu" aria-label="Menu administrateur">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <section className="content">
          <Outlet />
        </section>
      </div>
    </AppShell>
  )
}

export default AdminLayout