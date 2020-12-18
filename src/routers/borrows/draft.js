import Draft from "@/views/borrows/drafts/Index"
import List from "@/views/borrows/drafts/List"
import Edit from "@/views/borrows/drafts/Edit"
import Show from "@/views/borrows/drafts/Show"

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
    },
    {
      path: 'show/:borrow_id',
      name: 'show-draft',
      component: Show
    }
  ]
}
