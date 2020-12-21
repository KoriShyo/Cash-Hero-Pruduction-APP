import Index from "../views/assignLoanOfficer/Index"
import List from "../views/assignLoanOfficer/List"

export const assignLoanOfficerRouters = {
  path: 'assign-loan-officer',
  component: Index,
  redirect: '',
  children: [
    {
      path: '',
      name: 'InterestRate',
      component: List
    }
  ]
}
