import Dashboard from "../views/Dashboard"
import Permissions from "@/permissions"

export const dashboardRouters = {
  path: 'dashboard',
  name: 'dashboard',
  component: Dashboard,
  meta: {
    permissions: [Permissions.backend.dashboard.manage],
    groups: 'dashboard'
  },
}
