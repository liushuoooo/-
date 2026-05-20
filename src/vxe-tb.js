// import XEUtils from 'xe-utils'
import { VxeUI, VxeTable, VxeColumn } from 'vxe-table'
import {
  VxeIcon,
  VxeTooltip,
  VxeLoading
} from 'vxe-pc-ui'
// 导入主题变量，也可以重写主题变量
import 'vxe-table/styles/cssvar.scss'
import 'vxe-pc-ui/styles/cssvar.scss'
// 导入默认的语言
import zhCN from 'vxe-pc-ui/lib/language/zh-CN'

VxeUI.setI18n('zh-CN', zhCN)
VxeUI.setLanguage('zh-CN')

function LazyVxeTable(app) {
  app.use(VxeTable)
  app.use(VxeColumn)
}

function LazyVxeUI(app) {
  app.use(VxeIcon)
  app.use(VxeLoading)
  app.use(VxeTooltip)
}

export default function useTable(app) {
  app.use(LazyVxeUI).use(LazyVxeTable)
}
