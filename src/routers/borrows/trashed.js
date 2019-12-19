import Trashed from "../../views/borrows/trashes/Index";
import List from "../../views/borrows/trashes/List";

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
    }
  ]
}
