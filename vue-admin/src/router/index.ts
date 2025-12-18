import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../HomeView.vue'  
import {getToken} from '../utils/token' //Token设置

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      // 相当于这个about的子页面
      children: [
        // 用户资料
        {
          path: '/about',
          name: 'about',
          component: () => import('../views/AboutView.vue')
        },
        // 功能Echart
        {
          path: '/skill',
          name: 'skill',
          component: () => import('../views/SkillView.vue'),

        },
        // 懒加载瀑布流
        {
          path: '/lazy',
          name: 'lazy',
          component: () => import('../views/LazyView.vue'),
        },
        // node框架
        {
          path: '/node',
          name: 'node',
          component: () => import('../views/NodeView.vue'),
        },
        // 设置
        {
          path: '/setting',
          name: 'setting',
          component: () => import('../views/SettingView.vue')
        },
      ]
    },
    //登陆
    {
      path: '/Login',
      name: 'Login',
      component: () => import('../views/LoginView.vue')
    },
    //注册
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/register.vue')
    },
    //大JOSN优化
    {
      path: '/bigjson',
      name: 'bigjson',
      component: () => import('../views/bigjson/index.vue'),
      //
       children: [
      {
        path: '',
        name: 'BigJsonIndex',
        component: () => import('@/views/bigjson/index.vue')
      },
      {
        path: 'index1',
        name: 'BigJsonIndex1',
        component: () => import('@/views/bigjson/index1.vue')
      },
    ]
    },
    //虚拟列表
    {
      path: '/virtualList',
      name: 'virtualList',
      component: () => import('../views/virtualList/index.vue'),
      children: [
      {
        path: '',
        name: 'VirtualListIndex',
        component: () => import('../views/virtualList/index.vue')
      },
      {
        path: 'virtualList',
        name: 'VirtualListIndex4',
        component: () => import('../views/virtualList/virtualList.vue')
      },
    ]
    },
  ]
})

export default router

//路由登陆拦截
router.beforeEach((to, from, next) => {
// 登录或者注册才可以往下进行  
if (to.path == '/Login') {
  next();//不动
} else {
  const token = getToken(); // 获取 token
   console.log(token,'111')
  // token 不存在
  if (token === null || token === ''||!token) {
      next('/Login');
  } else {
      next();
  }
}
})
