import { lazy } from 'react';

// Route-level code splitting keeps large page sections out of the initial bundle.
export const appRoutes = [
    {
        path: '/',
        element: lazy(() => import('../sections/Home/Home')),
    },
    {
        path: '/projects',
        element: lazy(() => import('../sections/Projects/Projects')),
    },
    {
        path: '/projects/:id',
        element: lazy(() =>
            import('../sections/Projects/ProjectDetail/ProjectDetail')
        ),
    },
    {
        path: '/about',
        element: lazy(() => import('../sections/About/About')),
    },
    {
        path: '/contact',
        element: lazy(() => import('../sections/Contact/Contact')),
    },
];
