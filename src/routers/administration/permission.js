import Permission from '../../views/administration/permissions/Index'
import List from '../../views/administration/permissions/List'

export const permissionRouters = {
  path: 'permission',
  name: 'permission',
  component: Permission,
  redirect: '',
  children: [
    {
      path: '',
      name: 'list-permission',
      component: List,
    }
  ]
}
