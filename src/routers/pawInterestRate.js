import Layout from "../views/pawIntrestRate/Index"
import List from "../views/pawIntrestRate/List"
import Edit from "../views/pawIntrestRate/Edit"
import Create from "../views/pawIntrestRate/Create"
import Show from "../views/pawIntrestRate/Show"

export const pawnInterestRateRouters = {
  path: 'pawn-interest-rate',
  component: Layout,
  redirect: '',
  meta: {
    groups: 'pawn-interest-rate',
  },
  children: [
    {
      path: '',
      name: 'list-pawn-interest-rate',
      component: List,
      meta: {
        groups: 'pawn-interest-rate',
      },
    },
    {
      path: 'edit/:id',
      name: 'edit-pawn-interest-rate',
      component: Edit,
      meta: {
        groups: 'pawn-interest-rate',
      },
    },
    {
      path: 'create',
      name: 'create-pawn-interest-rate',
      component: Create,
      meta: {
        groups: 'pawn-interest-rate',
      },
    },
    {
      path: 'show/:id',
      name: 'show-pawn-interest-rate',
      component: Show,
      meta: {
        groups: 'pawn-interest-rate',
      },
    }
  ]
}
