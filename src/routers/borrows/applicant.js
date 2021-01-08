import Applicant from "@/views/borrows/applicants/Index"
import List from "@/views/borrows/applicants/List"
import Show from "@/views/borrows/applicants/Show"
import Edit from "@/views/borrows/applicants/Edit"
import ShowComment from "@/views/borrows/applicants/ShowComment"
import SwitchTableColumn from "@/views/borrows/applicants/SwitchTableColumn"

export const applicantRouters = {
  path: 'applicant',
  name: 'applicant',
  component: Applicant,
  redirect: 'applicant',
  children: [
    {
      path: '',
      name: 'list-applicant',
      component: List
    },
    {
      path: 'switch-table-column-applicant',
      name: 'switch-table-column-applicant',
      component: SwitchTableColumn
    },
    {
      path: 'show/:id',
      name: 'show-applicant',
      component: Show
    },
    {
      path: 'edit/:id',
      name: 'edit-applicant',
      component: Edit
    },
    {
      path: 'comments/:borrow_id',
      name: 'comments-applicant',
      component: ShowComment
    }
  ]
}
