import Draft from "../../views/borrows/drafts/Index";
import List from "../../views/borrows/drafts/List";
import Edit from "../../views/borrows/drafts/Edit";

export const draftRouters = {
  path: 'draft',
  name: 'draft',
  component: Draft,
  redirect: 'draft',
  children: [
    {
      path: '',
      name: 'list-draft',
      component: List
    },
    {
      path: 'edit/:borrow_id',
      name: 'edit-draft',
      component: Edit
    }
  ]
}
