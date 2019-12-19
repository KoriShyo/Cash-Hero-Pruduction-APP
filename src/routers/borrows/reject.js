import Reject from "../../views/borrows/rejects/Index";
import List from "../../views/borrows/rejects/List";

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
    }
  ]
}
