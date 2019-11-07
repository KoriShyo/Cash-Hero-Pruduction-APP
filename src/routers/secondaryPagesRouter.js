import Secondary from '../layouts/Secondary'
import Login from '../views/auth/Login'
import Register from '../views/auth/Register'

export const secondaryPagesRouter = {
  path: '/',
  name: 'Secondary',
  component: Secondary,
  redirect: 'Login',
  children: [
    {
      path: '',
      name: 'Login',
      component: Login
    },
    // {
    //   path: 'register',
    //   name: 'Register',
    //   component: Register
    // }
  ]
}
