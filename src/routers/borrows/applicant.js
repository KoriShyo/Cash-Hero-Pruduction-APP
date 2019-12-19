import Applicant from "../../views/borrows/applicants/Index";
import List from "../../views/borrows/applicants/List";
import Show from "../../views/borrows/applicants/Show";
import Edit from "../../views/borrows/applicants/Edit";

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
      path: 'show/:id',
      name: 'show-applicant',
      component: Show
    },
    {
      path: 'edit/:id',
      name: 'edit-applicant',
      component: Edit
    }
  ]
}
