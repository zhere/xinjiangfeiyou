import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/dashboard'
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('../views/dashboard/Dashboard.vue')
    },
    {
      path: '/customer/list',
      name: 'CustomerList',
      component: () => import('../views/customer/CustomerList.vue')
    },
    {
      path: '/customer/detail/:id',
      name: 'CustomerDetail',
      component: () => import('../views/customer/CustomerDetail.vue')
    },
    {
      path: '/customer/add',
      name: 'CustomerAdd',
      component: () => import('../views/customer/CustomerAdd.vue')
    },
    {
      path: '/customer/edit/:id',
      name: 'CustomerEdit',
      component: () => import('../views/customer/CustomerEdit.vue')
    },
    {
      path: '/visit/list',
      name: 'VisitList',
      component: () => import('../views/visit/VisitList.vue')
    },
    {
      path: '/visit/detail/:id',
      name: 'VisitDetail',
      component: () => import('../views/visit/VisitDetail.vue')
    },
    {
      path: '/visit/checkin',
      name: 'VisitCheckin',
      component: () => import('../views/visit/VisitCheckin.vue')
    },
    {
      path: '/sales/list',
      name: 'SalesList',
      component: () => import('../views/sales/SalesList.vue')
    },
    {
      path: '/sales/detail/:id',
      name: 'SalesDetail',
      component: () => import('../views/sales/SalesDetail.vue')
    },
    {
      path: '/sales/add',
      name: 'SalesAdd',
      component: () => import('../views/sales/SalesAdd.vue')
    },
    {
      path: '/statistics',
      name: 'Statistics',
      component: () => import('../views/statistics/Statistics.vue')
    },
    {
      path: '/system/account',
      name: 'AccountManagement',
      component: () => import('../views/system/AccountManagement.vue')
    },
    {
      path: '/system/role',
      name: 'RoleManagement',
      component: () => import('../views/system/RoleManagement.vue')
    },
    {
      path: '/system/rule',
      name: 'RuleSetting',
      component: () => import('../views/system/RuleSetting.vue')
    },
    {
      path: '/system/config',
      name: 'SystemConfig',
      component: () => import('../views/system/SystemConfig.vue')
    }
  ]
})

export default router