import User from '../../views/administration/user/Index'
import List from '../../views/administration/user/List'
import Create from '../../views/administration/user/Create'
import Edit from '../../views/administration/user/Edit'
import Show from '../../views/administration/user/Show'
import ResetPassword from '../../views/administration/user/ResetPassword'

export const userRouters = {
  path: 'user',
  component: User,
  redirect: '',
  children: [
    {
      path: '',
      name: 'list-user',
      component: List,
    },
    {
      path: 'create',
      name: 'create-user',
      component: Create,
    },
    {
      path: 'edit/:user_id',
      name: 'edit-user',
      component: Edit,
    },
    {
      path: 'show/:user_id',
      name: 'show-user',
      component: Show,
    },
    {
      path: 'reset-password/:user_id',
      name: 'reset-password',
      component: ResetPassword,
    },
  ]
}
