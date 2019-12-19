import LoanLayout from "../views/loan/Index";
import PayDayLoanList from "../views/loan/PayDayLoanList";
import PersonalLoanList from "../views/loan/PersonalLoanList";
import UnknownLoanTypeList from "../views/loan/UnknownLoanTypeList";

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
      path: 'personal-loan',
      name: 'PersonalLoanList',
      component: PersonalLoanList
    },
    {
      path: 'unknown-loan-type',
      name: 'UnknownLoanType',
      component: UnknownLoanTypeList
    }
  ]
}
