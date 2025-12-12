/**
 * 路由表
 */

export const AppRoutes = [
     {
    path: '/',
    name: '登录',
    component: () => import('@views/login/Login.vue')
  },
    {
    path: '/',
    name: '首页',
    component: () => import('@views/home/Home.vue')
  },
 
  
]
