import PersonalLoanInterestRateLayout from "../views/personalLoanInterestRate/Index";
import PersonalLoanInterestRateList from "../views/personalLoanInterestRate/List";
import PersonalLoanInterestRateEdit from "../views/personalLoanInterestRate/Edit";
import PersonalLoanInterestRateCreate from "../views/personalLoanInterestRate/Create";
import PersonalLoanInterestRateShow from "../views/personalLoanInterestRate/Show";

export const personalRouters = {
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
}
