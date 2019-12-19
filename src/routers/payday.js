import InterestRateLayout from "../views/payDayLoanInterestRate/Index";
import InterestRateList from "../views/payDayLoanInterestRate/List";
import InterestRateEdit from "../views/payDayLoanInterestRate/Edit";
import InterestRateCreate from "../views/payDayLoanInterestRate/Create";
import InterestRateShow from "../views/payDayLoanInterestRate/Show";

export const paydayRouters = {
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
}
