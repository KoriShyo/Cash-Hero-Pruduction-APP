import Permission from '../../views/administration/role/Index'
import List from '../../views/administration/role/List'
import Create from '../../views/administration/role/Create'
import Edit from '../../views/administration/role/Edit'
import Show from '../../views/administration/role/Show'

export const roleRouters = {
  path: 'role',
  name: 'role',
  component: Permission,
  redirect: '',
  children: [
    {
      path: '',
      name: 'list-role',
      component: List,
    },
    {
      path: 'create',
      name: 'create-role',
      component: Create,
    },
    {
      path: 'edit/:role_id',
      name: 'edit-role',
      component: Edit,
    },
    {
      path: 'show/:role_id',
      name: 'show-role',
      component: Show,
    },
  ]
}
