import Client from "../../views/borrows/clients/Index";
import List from "../../views/borrows/clients/List";
import NewLoan from "../../views/borrows/clients/NewLoan";

export const clientRouters = {
  path: 'client',
  name: 'client',
  component: Client,
  redirect: 'client',
  children: [
    {
      path: '',
      name: 'list-client',
      component: List
    },
    {
      path: 'create-loan/:borrowerId',
      name: 'create-loan',
      component: NewLoan
    },
  ]
}
