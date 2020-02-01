import Administration from '../../views/administration/Index'
import {permissionRouters} from "./permission"
import {roleRouters} from "./role"

export const administrationRouters = {
  path: 'administration',
  name: 'administration',
  component: Administration,
  redirect: 'user-list',
  children: [
    roleRouters,
    permissionRouters,
  ]
}
