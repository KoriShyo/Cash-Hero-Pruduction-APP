import InvestLayout from "../views/invests/Index";
import InvestList from "../views/invests/List";
import InvestEdit from "../views/invests/Edit";
import InvestShow from "../views/invests/Show";

export const investRouters = {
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
}
