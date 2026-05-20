import SvgIcon from '@/components/SvgIcon/index.vue'
import Pagination from '@/components/Pagination/index.vue'
import RightToolbar from '@/components/RightToolbar/index.vue'
import FileUpload from '@/components/FileUpload/index.vue'
import ImageUpload from '@/components/ImageUpload/index.vue'
import ImagePreview from '@/components/ImagePreview/index.vue'
import DictTag from '@/components/DictTag/index.vue'
import Dialog from '@/components/Dialog/index.vue'
import MyTable from '@/components/MyTable/index.vue'

export default function installGlobalComponents(app) {
  app.component('DictTag', DictTag)
  app.component('Pagination', Pagination)
  app.component('UploadFile', FileUpload)
  app.component('UploadImage', ImageUpload)
  app.component('ImagePreview', ImagePreview)
  app.component('RightToolbar', RightToolbar)
  app.component('svg-icon', SvgIcon)
  app.component('ZrDialog', Dialog)
  app.component('MyTable', MyTable)
}
