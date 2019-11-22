import Primary from '../layouts/Primary'

import Dashboard from './../views/Dashboard'
// borrow
import BorrowLayout from './../views/borrows/Index'
import Borrower from './../views/borrows/Borrower'
import Draft from './../views/borrows/Draft'
import Trash from './../views/borrows/Trash'
import Applicant from './../views/borrows/Applicant'
import Rejected from './../views/borrows/Rejected'
import BorrowerShow from './../views/borrows/Show'
import BorrowerEdit from './../views/borrows/Edit'
import NewLoan from './../views/borrows/NewLoan'
// invest
import InvestLayout from './../views/invests/Index'
import InvestList from './../views/invests/List'
import InvestEdit from './../views/invests/Edit'
import InvestShow from './../views/invests/Show'
// referral
import ReferralLayout from './../views/referrals/Index'
import ReferralList from './../views/referrals/List'
import ReferralShow from './../views/referrals/Show'
import ReferralEdit from './../views/referrals/Edit'
// Membership
import MembershipLayout from './../views/membership/Index'
import MembershipList from './../views/membership/List'
import MembershipShow from './../views/membership/Show'
import MembershipEdit from './../views/membership/Edit'
import MembershipCreate from './../views/membership/Create'
// interest rate
import InterestRateLayout from './../views/payDayLoanInterestRate/Index'
import InterestRateList from './../views/payDayLoanInterestRate/List'
import InterestRateShow from './../views/payDayLoanInterestRate/Show'
import InterestRateEdit from './../views/payDayLoanInterestRate/Edit'
import InterestRateCreate from './../views/payDayLoanInterestRate/Create'
// interest rate personal
import PersonalLoanInterestRateLayout from './../views/personalLoanInterestRate/Index'
import PersonalLoanInterestRateList from './../views/personalLoanInterestRate/List'
import PersonalLoanInterestRateShow from './../views/personalLoanInterestRate/Show'
import PersonalLoanInterestRateEdit from './../views/personalLoanInterestRate/Edit'
import PersonalLoanInterestRateCreate from './../views/personalLoanInterestRate/Create'
// loan
import LoanLayout from './../views/loan/Index'
import PayDayLoanList from './../views/loan/PayDayLoanList'
import PersonalLoanList from './../views/loan/PersonalLoanList'
import UnknownLoanTypeList from './../views/loan/UnknownLoanTypeList'
// user
import UserLayout from '../views/users/Layout'
import UserIndex from '../views/users/Index'
// profile scoring
import Criteria from '../views/profileScoring/Index'
import ListCriteria from '../views/profileScoring/List'

export const pagesRouter = {
  path: '/admin',
  name: 'primary',
  component: Primary,
  redirect: 'dashboard',
  children: [
    {
      path: 'dashboard',
      name: 'Dashboard',
      component: Dashboard
    },
    {
      path: 'borrow',
      component: BorrowLayout,
      redirect: '',
      children: [
        {
          path: 'borrower',
          name: 'Borrower',
          component: Borrower,
          meta: {
            groups: 'client'
          }
        },
        {
          path: 'draft',
          name: 'Draft',
          component: Draft,
          meta: {
            groups: 'draft'
          }
        },
        {
          path: 'trash',
          name: 'Trash',
          component: Trash,
          meta: {
            groups: 'trash'
          }
        },
        {
          path: 'applicant',
          name: 'Applicant',
          component: Applicant,
          meta: {
            groups: 'applicant'
          }
        },
        {
          path: 'rejected',
          name: 'Rejected',
          component: Rejected,
          meta: {
            groups: 'rejected'
          }
        },
        {
          path: 'show/:id',
          name: 'BorrowerShow',
          component: BorrowerShow,
          meta: {
            groups: 'applicant'
          }
        },
        {
          path: 'edit/:id',
          name: 'BorrowerEdit',
          component: BorrowerEdit,
          meta: {
            groups: 'applicant'
          }
        },
        {
          path: 'new-loan/:borrowerId/:loanId?',
          name: 'NewLoan',
          component: NewLoan,
          meta: {
            groups: 'applicant'
          }
        },
        {
          path: 'show-loan/:borrowerId/:loanId',
          name: 'ShowLoan',
          component: NewLoan,
          meta: {
            groups: 'applicant'
          }
        }
      ]
    },
    {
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
    },
    {
      path: 'invest',
      component: InvestLayout,
      redirect: '',
      children: [
        {
          path: '',
          name: 'Invest',
          component: InvestList
        },
        {
          path: 'edit/:id',
          name: 'InvestEdit',
          component: InvestEdit
        },
        {
          path: 'show/:id',
          name: 'InvestShow',
          component: InvestShow
        }
      ]
    },
    {
      path: 'referral',
      component: ReferralLayout,
      redirect: '',
      children: [
        {
          path: '',
          name: 'Referral',
          component: ReferralList
        },
        {
          path: 'edit/:id',
          name: 'ReferralEdit',
          component: ReferralEdit
        },
        {
          path: 'show/:id',
          name: 'ReferralShow',
          component: ReferralShow
        }
      ]
    },
    {
      path: 'membership',
      component: MembershipLayout,
      redirect: '',
      children: [
        {
          path: '',
          name: 'Membership',
          component: MembershipList
        },
        {
          path: 'create',
          name: 'MembershipCreate',
          component: MembershipCreate
        },
        {
          path: 'edit/:uuid',
          name: 'MembershipEdit',
          component: MembershipEdit
        },
        {
          path: 'show/:uuid',
          name: 'MembershipShow',
          component: MembershipShow
        }
      ]
    },
    {
      path: 'pay-day-interest-rate',
      component: InterestRateLayout,
      redirect: '',
      children: [
        {
          path: '',
          name: 'InterestRate',
          component: InterestRateList
        },
        {
          path: 'edit/:id',
          name: 'InterestRateEdit',
          component: InterestRateEdit
        },
        {
          path: 'create',
          name: 'InterestRateCreate',
          component: InterestRateCreate
        },
        {
          path: 'show/:id',
          name: 'InterestRateShow',
          component: InterestRateShow
        }
      ]
    },
    {
      path: 'personal-interest-rate',
      component: PersonalLoanInterestRateLayout,
      redirect: '',
      children: [
        {
          path: '',
          name: 'PersonalLoanInterestRateList',
          component: PersonalLoanInterestRateList
        },
        {
          path: 'edit/:id',
          name: 'PersonalLoanInterestRateEdit',
          component: PersonalLoanInterestRateEdit
        },
        {
          path: 'create',
          name: 'PersonalLoanInterestRateCreate',
          component: PersonalLoanInterestRateCreate
        },
        {
          path: 'show/:id',
          name: 'PersonalLoanInterestRateShow',
          component: PersonalLoanInterestRateShow
        }
      ]
    },
    {
      path: 'profile-scoring',
      component: Criteria,
      redirect: '',
      children: [
        {
          path: '',
          name: 'list-criteria',
          component: ListCriteria
        }
      ]
    },
    {
      path: 'user',
      name: 'UserLayout',
      component: UserLayout,
      redirect: '/',
      children: [
        {
          path: '',
          name: 'Profile',
          component: UserIndex
        }
      ]
    }
  ]
}
