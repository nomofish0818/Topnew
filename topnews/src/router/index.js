import { createWebHashHistory, createRouter } from 'vue-router'

//创建路由规则：路径与组件的映射关系
let routes = [
   {
    path: '/',
    redirect:'/newsHome/topNews'
   },   
   {
    path:'/newsHome',
    component: () => import('@/views/news/NewsHome.vue'),
    children:[
      {
        path:'topNews',
        component: () => import('@/views/news/TopNews.vue')
      },
      {
       path:'classificationNews',
        component: () => import('@/views/news/ClassificationNews.vue')
      }
    ]
   },
   {
   path:'/weatherHome',
    component: () => import('@/views/weather/WeatherHome.vue')
   }
 
 
]

//创建路由实例
const router = createRouter({
  history: createWebHashHistory(),
  // routes:routes
  routes
})



export default router