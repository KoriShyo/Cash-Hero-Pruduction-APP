import Cancelled from "@/views/borrows/cancelled/Index"
import List from "@/views/borrows/cancelled/List"
import Show from "@/views/borrows/cancelled/Show"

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
    }
  ]
}
