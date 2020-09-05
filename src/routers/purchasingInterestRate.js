import Layout from "../views/purchasingInterestRate/Index"
import List from "../views/purchasingInterestRate/List"
import Edit from "../views/purchasingInterestRate/Edit"
import Create from "../views/purchasingInterestRate/Create"
import Show from "../views/purchasingInterestRate/Show"

export const purchasingInterestRateRouters = {
  path: 'purchasing-interest-rate',
  component: Layout,
  redirect: '',
  meta: {
    groups: 'purchasing-interest-rate',
  },
  children: [
    {
      path: '',
      name: 'list-purchasing-interest-rate',
      component: List,
      meta: {
        groups: 'purchasing-interest-rate',
      },
    },
    {
      path: 'edit/:id',
      name: 'edit-purchasing-interest-rate',
      component: Edit,
      meta: {
        groups: 'purchasing-interest-rate',
      },
    },
    {
      path: 'create',
      name: 'create-purchasing-interest-rate',
      component: Create,
      meta: {
        groups: 'purchasing-interest-rate',
      },
    },
    {
      path: 'show/:id',
      name: 'show-purchasing-interest-rate',
      component: Show,
      meta: {
        groups: 'purchasing-interest-rate',
      },
    }
  ]
}
