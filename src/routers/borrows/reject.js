import Reject from "@/views/borrows/rejects/Index"
import List from "@/views/borrows/rejects/List"
import Show from "@/views/borrows/rejects/Show"

export const rejectRouters = {
  path: 'rejected',
  name: 'rejected',
  component: Reject,
  redirect: 'rejected',
  children: [
    {
      path: '',
      name: 'list-rejected',
      component: List
    },
    {
      path: 'show/:borrow_id',
      name: 'show-rejected',
      component: Show
    }
  ]
}
