import { createWebHistory, createRouter } from 'vue-router'
import Layout from '@/layout'

/**
 * Note: 路由配置项
 *
 * hidden: true                     // 当设置 true 的时候该路由不会再侧边栏出现 如401，login等页面，或者如一些编辑页面/edit/1
 * alwaysShow: true                 // 当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式--如组件页面
 *                                  // 只有一个时，会将那个子路由当做根路由显示在侧边栏--如引导页面
 *                                  // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                  // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect             // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'               // 设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * query: '{"id": 1, "name": "ry"}' // 访问路由的默认传递参数
 * meta : {
    noCache: true                   // 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'                  // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'                // 设置该路由的图标，对应路径src/assets/icons/svg
    breadcrumb: false               // 如果设置为false，则不会在breadcrumb面包屑中显示
    activeMenu: '/system/user'      // 当路由设置了该属性，则会高亮相对应的侧边栏。
  }
 */

// 公共路由
export const constantRoutes = [
  {
    path: '/redirect',
    component: Layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect/index.vue')
      },
      {
        path: '/netList',
        component: () => import('@/views/platform/review/netList.vue'),
        hidden: true
      },
      {
        path: '/meetingList',
        component: () => import('@/views/platform/review/meetinglist.vue'),
        hidden: true
      },
      {
        path: '/publicNotice',
        component: () => import('@/views/publicNotice'),
        name: 'PublicNotice',
        meta: { title: '公示' },
        hidden: true
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/login'),
    hidden: true
  },
  {
    path: '/changeUpload',
    component: () => import('@/views/platform/charge/upload.vue'),
    hidden: true
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/error/404'),
    hidden: true
  },
  {
    path: '/401',
    component: () => import('@/views/error/401'),
    hidden: true
  },
  {
    path: '/error',
    component: () => import('@/views/error/Error'),
    hidden: true
  },
  // 产业重大专项
  {
    path: '/majorSpecialProjects',
    component: () => import('@/components/sqTian/majorSpecialProjects/index.vue'),
    hidden: true
  },
  // 科学研究
  {
    path: '/scientificResearch',
    component: () => import('@/components/sqTian/scientificResearch/index.vue'),
    hidden: true
  },
  // 人文社科
  {
    path: '/topicResearchDevelopment',
    component: () => import('@/components/sqTian/topicResearchDevelopment/index.vue'),
    hidden: true
  },
  // 燕赵黄金台
  {
    path: '/goldenPlatform',
    component: () => import('@/components/sqTian/goldenPlatform/index.vue'),
    hidden: true
  },
  // u40
  {
    path: '/u40',
    component: () => import('@/components/sqTian/u40/index.vue'),
    hidden: true
  },
  /**任务书填写 */
  {
    path: '/majorSpecialProjectsRw',
    component: () => import('@/views/platform/taskbook/components/rwTian/majorSpecialProjects/index.vue'),
    hidden: true
  },
  {
    path: '/scientificResearchRw',
    component: () => import('@/views/platform/taskbook/components/rwTian/scientificResearch/index.vue'),
    hidden: true
  },
  {
    path: '/topicResearchDevelopmentRw',
    component: () => import('@/views/platform/taskbook/components/rwTian/topicResearchDevelopment/index.vue'),
    hidden: true
  },
  {
    path: '/majorSpecialProjectsRwCk',
    component: () => import('@/views/platform/taskbook/components/rwTian/majorSpecialProjectsCk/index.vue'),
    hidden: true
  },
  {
    path: '/scientificResearchRwCk',
    component: () => import('@/views/platform/taskbook/components/rwTian/scientificResearchCk/index.vue'),
    hidden: true
  },
  {
    path: '/topicResearchDevelopmentRwCk',
    component: () => import('@/views/platform/taskbook/components/rwTian/topicResearchDevelopmentCk/index.vue'),
    hidden: true
  },
  {
    path: '/majorSpecialProjectsPs',
    component: () => import('@/components/sqTianPs/majorSpecialProjects/index.vue'),
    hidden: true
  },
  {
    path: '/scientificResearchPs',
    name: '/scientificResearchPs',
    component: () => import('@/components/sqTianPs/scientificResearch/index.vue'),
    hidden: true
  },
  {
    path: '/topicResearchDevelopmentPs',
    component: () => import('@/components/sqTianPs/topicResearchDevelopment/index.vue'),
    hidden: true
  },
  // u40
  {
    path: '/u40Ps',
    component: () => import('@/components/sqTianPs/u40/index.vue'),
    hidden: true
  },
  // 年度绩效查看
  {
    path: '/formance',
    component: () => import('@/components/sqTian/platformperformance/index.vue'),
    hidden: true
  },
  // 高校应用技术研发中心
  {
    path: '/R&DCenter',
    component: () => import('@/views/platform/placceptance/AcceptanceReport/R&DCenter/index.vue'),
    hidden: true
  },
  // 高等学校人文社会科学重点研究基地
  {
    path: '/researchBase',
    component: () => import('@/views/platform/placceptance/AcceptanceReport/ResearchBase/index.vue'),
    hidden: true
  },
  // 协同创新中心
  {
    path: '/InnovationCenter',
    component: () => import('@/views/platform/placceptance/AcceptanceReport/InnovationCenter/index.vue'),
    hidden: true
  },
  // 验收申请
  {
    path: '/acceptanceApplication',
    component: () => import('@/views/platform/check/acceptanceApplication/index.vue'),
    hidden: true
  },
  // 验收证书申请
  {
    path: '/acceptanceCertificateApplication',
    component: () => import('@/views/platform/checkcert/acceptanceApplication/index.vue'),
    hidden: true
  },
  // 选题
  {
    path: '/fillInAndView',
    component: () => import('@/views/platform/topic/fillInAndView.vue'),
    hidden: true
  },
  // 基本科研业务费 填写/查看
  {
    path: '/researchexpensesFillInAndView',
    component: () => import('@/views/platform/researchexpenses/components/fillInAndView.vue'),
    hidden: true
  },
  {
    path: '',
    component: Layout,
    redirect: '/index',
    children: [
      {
        path: '/index',
        component: () => import('@/views/index'),
        name: 'Index',
        meta: { title: '首页', icon: 'index', affix: true, titleKey: 'menu.home' }
      }
    ]
  },
  {
    path: '/user',
    component: Layout,
    hidden: true,
    redirect: 'noredirect',
    children: [
      {
        path: 'profile',
        component: () => import('@/views/system/user/profile/index'),
        name: 'Profile',
        meta: { title: '个人中心', icon: 'user', titleKey: 'menu.personalCenter' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_APP_ROUTER_PREFIX),
  routes: constantRoutes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router
