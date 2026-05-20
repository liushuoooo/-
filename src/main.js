import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'dayjs/locale/zh-cn'
import App from './App'
import router from './router'
import directive from './directive' // directive
import vxetb from './vxe-tb'
import 'default-passive-events'
// 注册指令
import plugins from './plugins' // plugins
import vueI18n from './i18n/index'
import pinia from '@/store/index'
// svg图标
import '@/assets/iconfont/iconfont.js' //iconfont
import 'virtual:svg-icons-register'
import elementIcons from '@/components/SvgIcon/svgicon'
import './permission'
import installGlobalProperties from '@/plugins/global-properties'
import installGlobalComponents from '@/plugins/global-components'
import '@/assets/styles/index.scss' // global css

const app = createApp(App)
installGlobalProperties(app)
installGlobalComponents(app)
directive(app)
vxetb(app)
app.use(pinia).use(router).use(plugins).use(ElementPlus, {}).use(elementIcons).use(vueI18n).mount('#app')
