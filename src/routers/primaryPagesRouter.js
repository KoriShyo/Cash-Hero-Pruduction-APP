import Primary from "../layouts/Primary";
import Home from "../views/Home";

export const pagesRouter = {
    path: '',
    name: 'primary',
    component: Primary,
    redirect: '/',
    children: [
        {
            path: '/',
            name: 'home',
            component: Home
        }
    ]
}