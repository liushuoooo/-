import router from './router'
// import NProgress from 'nprogress'
// import 'nprogress/nprogress.css'
import { getToken } from '@/utils/auth'
import { isHttp } from '@/utils/validate'
import useUserStore from '@/store/modules/user'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'
import { getQueryObject } from '@/utils/index'
// NProgress.configure({ showSpinner: false })
const whiteList = ['/login', '/auth-redirect', '/bind', '/register', '/error']
router.beforeEach((to, from, next) => {
  // NProgress.start()
  if (getToken()) {
    to.meta.title && useSettingsStore().setTitle(to.meta.title)
    if (to.path === '/login') {
      next({ path: '/' })
      // NProgress.done()
    } else {
      // 判断当前用户是否已拉取完user_info信息
      if (useUserStore().roles.length === 0) {
        useUserStore()
          .getInfo()
          .then(() => {
            usePermissionStore()
              .generateRoutes()
              .then((accessRoutes) => {
                // 根据roles权限生成可访问的路由表
                accessRoutes.forEach((route) => {
                  if (!isHttp(route.path)) {
                    router.addRoute(route)
                  }
                })
                next({ ...to, replace: true })
              })
          })
          .catch(() => {
            useUserStore().logOut().then(() => {
              next({ path: '/' })
            })
          })
      } else {
        next()
      }
    }
  } else {
    if (whiteList.indexOf(to.path) !== -1) {
      next()
    } else {
      var toPath = to.fullPath // /index?redirect=/demo
      var obj = getQueryObject(to.fullPath)
      if (obj.redirect) {
        toPath = obj.redirect
      }
      next(`/login?redirect=${encodeURIComponent(toPath)}`) // 否则全部重定向到登录页
      // NProgress.done()
    }
  }
})
// router.afterEach(() => {
//   NProgress.done()
// })
