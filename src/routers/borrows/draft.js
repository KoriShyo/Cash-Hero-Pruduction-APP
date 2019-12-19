import Draft from "../../views/borrows/drafts/Index";
import List from "../../views/borrows/drafts/List";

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
    }
  ]
}
