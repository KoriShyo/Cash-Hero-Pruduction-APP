import ReferralLayout from "../views/referrals/Index";
import ReferralList from "../views/referrals/List";
import ReferralEdit from "../views/referrals/Edit";
import ReferralShow from "../views/referrals/Show";

export const referralRouters = {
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
}
