import Criteria from "../views/profileScoring/Index";
import ListCriteria from "../views/profileScoring/List";

export const profileScoringRouters = {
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
}
