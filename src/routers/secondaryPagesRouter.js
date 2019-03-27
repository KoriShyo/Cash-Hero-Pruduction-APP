import Secondary from "../layouts/Secondary";
import About from "../views/About";
import Service from "../views/Service";
import Portfolio from "../views/Portfolio";
import Contact from "../views/Contact";

export const secondaryPagesRouter = {
    path: '',
    name: 'secondary',
    component: Secondary,
    redirect: '/about',
    children: [
        {
            path: '/about',
            name: 'about',
            component: About
        },
        {
            path: '/service',
            name: 'service',
            component: Service
        },
        {
            path: '/portfolio',
            name: 'portfolio',
            component: Portfolio
        },
        {
            path: '/contact',
            name: 'contact',
            component: Contact
        }
    ]
}
