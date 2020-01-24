import Background from "../views/background/Index"
import List from "../views/background/List"
import Create from "../views/background/Create"
import Edit from "../views/background/Edit"
import Show from "../views/background/Show"

export const backgroundRouters = {
  path: 'background',
  component: Background,
  redirect: '',
  children: [
    {
      path: '',
      name: 'list-background',
      component: List
    },
    {
      path: 'create',
      name: 'create-background',
      component: Create
    },
    {
      path: 'edit/:uuid',
      name: 'edit-background',
      component: Edit
    },
    {
      path: 'show/:uuid',
      name: 'show-background',
      component: Show
    }
  ]
}
