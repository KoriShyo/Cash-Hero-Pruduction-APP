import Cancelled from "@/views/borrows/cancelled/Index"
import List from "@/views/borrows/cancelled/List"
import Show from "@/views/borrows/cancelled/Show"
import Edit from "@/views/borrows/cancelled/Edit"

export const cancelRouters = {
  path: 'cancelled',
  name: 'cancelled',
  component: Cancelled,
  redirect: 'rejected',
  children: [
    {
      path: '',
      name: 'list-cancelled',
      component: List
    },
    {
      path: 'show/:borrow_id',
      name: 'show-cancelled',
      component: Show
    },
    {
      path: 'edit/:borrow_id',
      name: 'edit-cancelled',
      component: Edit
    }
  ]
}
