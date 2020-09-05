import LoanLayout from "../views/loan/Index"
import PayDayLoanList from "../views/loan/PayDayLoanList"
import PersonalLoanList from "../views/loan/PersonalLoanList"
import UnknownLoanTypeList from "../views/loan/UnknownLoanTypeList"
import PawnLoanList from "../views/loan/PawnLoanList"
import PurchasingLoanList from "../views/loan/PurchasingLoanList"
import Show from "../views/loan/Show"
import Edit from "../views/loan/Edit"

export const loanRouters = {
  path: 'loan',
  component: LoanLayout,
  redirect: '',
  children: [
    {
      path: 'pay-day-loan',
      name: 'PayDayLoanList',
      component: PayDayLoanList
    },
    {
      path: 'show/:loan_id',
      name: 'show-loan',
      component: Show
    },
    {
      path: 'edit/:loan_id',
      name: 'edit-loan',
      component: Edit
    },
    {
      path: 'personal-loan',
      name: 'PersonalLoanList',
      component: PersonalLoanList
    },
    {
      path: 'unknown-loan-type',
      name: 'UnknownLoanType',
      component: UnknownLoanTypeList
    },
    {
      path: 'pawn-loan',
      name: 'list-pawn-loan',
      component: PawnLoanList
    },
    {
      path: 'purchasing-loan',
      name: 'list-purchasing-loan',
      component: PurchasingLoanList
    },
  ]
}
