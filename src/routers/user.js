import UserLayout from "../views/users/Layout";
import UserIndex from "../views/users/Index";

export const userRouters = {
  path: 'user',
  name: 'UserLayout',
  component: UserLayout,
  redirect: '/',
  children: [
    {
      path: '',
      name: 'Profile',
      component: UserIndex
    }
  ]
}
