import { downFile } from '@/utils/request'
import signalR from '@/signalr/signalr'
import { getConfigKey } from '@/api/system/config'
import { getDicts } from '@/api/system/dict/data'
import { parseTime, resetForm, addDateRange, handleTree, selectDictLabel, download } from '@/utils/ruoyi'
import dateOptions from '@/utils/dateOptions'

export default function installGlobalProperties(app) {
  signalR.init(import.meta.env.VITE_APP_SOCKET_API)
  app.config.globalProperties.signalr = signalR
  app.config.globalProperties.getConfigKey = getConfigKey
  app.config.globalProperties.getDicts = getDicts
  app.config.globalProperties.download = download
  app.config.globalProperties.downFile = downFile
  app.config.globalProperties.parseTime = parseTime
  app.config.globalProperties.resetForm = resetForm
  app.config.globalProperties.handleTree = handleTree
  app.config.globalProperties.addDateRange = addDateRange
  app.config.globalProperties.selectDictLabel = selectDictLabel
  app.config.globalProperties.dateOptions = dateOptions
}
