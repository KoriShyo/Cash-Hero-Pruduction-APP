import Client from "../../views/borrows/clients/Index";
import List from "../../views/borrows/clients/List";
import Show from "../../views/borrows/clients/Show";
import Edit from "../../views/borrows/clients/Edit";
import NewLoan from "../../views/borrows/clients/NewLoan";
import ChangeBorrowerId from "../../views/borrows/clients/ChangeBorrowerId";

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
      path: 'show/:borrow_id',
      name: 'show-client',
      component: Show
    },
    {
      path: 'edit/:borrow_id',
      name: 'edit-client',
      component: Edit
    },
    {
      path: 'create-loan/:borrowerId',
      name: 'create-loan',
      component: NewLoan
    },
    {
      path: 'change-borrower-id/:borrow_id',
      name: 'change-borrower-id',
      component: ChangeBorrowerId
    },
  ]
}
