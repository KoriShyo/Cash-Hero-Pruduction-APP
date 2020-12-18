import Trashed from "@/views/borrows/trashes/Index"
import List from "@/views/borrows/trashes/List"
import Show from "@/views/borrows/trashes/Show"

export const trashedRouters = {
  path: 'trashed',
  name: 'trashed',
  component: Trashed,
  redirect: 'trashed',
  children: [
    {
      path: '',
      name: 'list-trashed',
      component: List
    },
    {
      path: 'show/:borrow_id',
      name: 'show-trashed',
      component: Show
    }
  ]
}
