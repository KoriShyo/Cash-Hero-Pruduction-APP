import MembershipLayout from "../views/membership/Index";
import MembershipList from "../views/membership/List";
import MembershipCreate from "../views/membership/Create";
import MembershipEdit from "../views/membership/Edit";
import MembershipShow from "../views/membership/Show";

export const membershipRouters = {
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
}
