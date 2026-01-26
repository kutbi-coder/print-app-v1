import { createRouter, createWebHistory } from 'vue-router';

//import CustomersView from '@/views/CustomersView.vue';
import EmployeesView from '@/views/EmployeesView.vue';

import DashboardView from '../views/DashboardView.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'dashboard',
            component: DashboardView,
        },
        {
            path: '/neu',
            name: 'new-order',
            // route level code-splitting
            // this generates a separate chunk (About.[hash].js) for this route
            // which is lazy-loaded when the route is visited.
            component: () => import('@/views/NewOrderView.vue'),
        },
        {
            path: '/employees',
            name: 'employees',
            component: EmployeesView,
        },
        {
            path: '/customers',
            name: 'customers',
            // route level code-splitting
            // this generates a separate chunk (About.[hash].js) for this route
            // which is lazy-loaded when the route is visited.
            component: () => import('@/views/CustomersView.vue'),
        },
        {
            path: '/customers-form',
            name: 'customers-form',
            // route level code-splitting
            // this generates a separate chunk (About.[hash].js) for this route
            // which is lazy-loaded when the route is visited.
            component: () =>
                import('../components/customers/NewCustomerFormComp.vue'),
        },
    ],
});

export default router;
