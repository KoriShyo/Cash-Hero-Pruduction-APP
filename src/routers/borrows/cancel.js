import Cancelled from "../../views/borrows/cancelled/Index"
import List from "../../views/borrows/cancelled/List"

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
    }
  ]
}
