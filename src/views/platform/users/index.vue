<template>
  <div class="app-container">
    <el-row>
      <el-col>
        <!-- 查询条件 -->
        <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch">
          <el-form-item label="登录账号或姓名" prop="userName">
            <el-input v-model="queryParams.userName" placeholder="请输入登录账号或姓名" clearable style="width: 240px" @keyup.enter="handleQuery" />
          </el-form-item>
          <el-form-item label="手机号码" prop="tel">
            <el-input v-model="queryParams.tel" placeholder="请输入手机号码" clearable style="width: 240px" @keyup.enter="handleQuery" />
          </el-form-item>
          <el-form-item label="状态" prop="status">
            <el-select v-model="queryParams.status" placeholder="用户状态" clearable style="width: 240px">
              <el-option label="正常" :value="0" />
              <el-option label="停用" :value="1" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
            <el-button icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
          </el-form-item>
        </el-form>
        <!-- 操作按钮 -->
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" size="small" plain icon="Plus" @click="handleAdd" v-hasPermi="['platform:declusers:add']">
              {{ $t('btn.add') }}
            </el-button>
          </el-col>
          <!-- <el-col :span="1.5">
            <el-button
              type="success"
              size="small"
              plain
              icon="Edit"
              :disabled="single"
              @click="handleUpdate"
              v-hasPermi="['platform:declusers:delete']">
              {{ $t('btn.edit') }}
            </el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button
              type="danger"
              size="small"
              plain
              icon="Delete"
              :disabled="multiple"
              @click="handleDelete"
              v-hasPermi="['platform:declusers:remove']">
              {{ $t('btn.delete') }}
            </el-button>
          </el-col> -->
          <!-- <el-col :span="1.5">
            <el-button type="info" size="small" plain icon="Upload" @click="handleImport" v-hasPermi="['platform:declusers:import']">
              {{ $t('btn.import') }}
            </el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="warning" size="small" plain icon="Download" @click="handleExport" v-hasPermi="['platform:declusers:export']">
              {{ $t('btn.export') }}
            </el-button>
          </el-col> -->

          <right-toolbar v-model:showSearch="showSearch" @queryTable="getList" :columns="columns"></right-toolbar>
        </el-row>
        <!-- 表格 -->
        <el-table :data="userList" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="50" align="center" :selectable="checkSelectable" />
          <el-table-column label="登录账号" align="center" prop="userName" min-width="140" />
          <el-table-column label="姓名" align="center" prop="nickName" min-width="100" />
          <el-table-column label="手机号码" align="center" prop="tel" min-width="120" />
          <el-table-column label="邮箱" align="center" prop="email" min-width="280" />
          <el-table-column label="启用" align="center" min-width="100">
            <template #default="{ row }">
              <el-switch
                v-model="row.status"
                :active-value="0"
                :inactive-value="1"
                active-text="是"
                inactive-text="否"
                inline-prompt
                @change="handleStatusChange(row)"></el-switch>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" min-width="280" class-name="small-padding fixed-width">
            <template #default="scope">
              <el-button link type="primary" size="small" icon="edit" @click="handleUpdate(scope.row)" v-hasPermi="['platform:declusers:edit']">
                修改
              </el-button>
              <el-button
                link
                type="success"
                size="small"
                icon="grid"
                @click="handleResetPwd(scope.row)"
                v-hasPermi="['platform:declusers:resetPwd']">
                重置密码
              </el-button>
              <el-button type="danger" link size="small" icon="delete" @click="handleDelete(scope.row)" v-hasPermi="['platform:declusers:delete']"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
        <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
      </el-col>
    </el-row>

    <!-- 添加或修改用户配置对话框 -->
    <el-dialog :title="title" v-model="open" width="800px" append-to-body :close-on-click-modal="false" @close="cancel">
      <el-form :model="form" ref="userRef" :rules="rules" label-width="auto" label-position="left">
        <el-form-item label="登录账号" prop="userName">
          <el-input :disabled="isDialogTitle == 1" v-model="form.userName" placeholder="请输入登录账号" />
        </el-form-item>
        <el-form-item v-if="isDialogTitle == 0" label="初始密码" prop="password">
          <el-input v-model="form.password" placeholder="请输入初始密码" />
        </el-form-item>
        <el-form-item label="姓名" prop="nickName">
          <el-input v-model="form.nickName" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="身份证号" prop="idnumber">
          <el-input v-model="form.idnumber" placeholder="请输入身份证号" maxlength="18" />
        </el-form-item>
        <el-form-item label="电子邮件" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" maxlength="50" />
        </el-form-item>
        <el-form-item label="手机号" prop="tel">
          <el-input v-model="form.tel" placeholder="请输入手机号码" maxlength="11" />
        </el-form-item>
        <el-form-item label="办公电话" prop="officenumber">
          <el-input v-model="form.officenumber" placeholder="请输入办公电话" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button text @click="cancel">{{ $t('btn.cancel') }}</el-button>
        <el-button type="primary" @click="submitForm">{{ $t('btn.submit') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="user">
import { changeUserStatus, listUser, resetUserPwd, delUser, updateUser, addUser, exportUser } from '@/api/platform/user'
import { getInfo } from '@/api/system/login'
import { ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
const router = useRouter()
const { proxy } = getCurrentInstance()
const isDialogTitle = ref()
const userList = ref([])
const open = ref(false)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const userRef = ref()
const total = ref(0)
const title = ref('')
// 列显隐信息
const columns = ref([
  { key: 1, label: `登录账号`, visible: true, prop: 'userName' },
  { key: 2, label: `姓名`, visible: true, prop: 'nickName' },
  { key: 4, label: `手机号码`, visible: true, prop: 'tel' },
  { key: 0, label: `邮箱`, visible: true, prop: 'email' },
  { key: 5, label: `状态`, visible: true, prop: 'status' }
])

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10
  },
  rules: {
    userName: [{ required: true, message: '登录账号不能为空', trigger: 'blur' }],
    password: [
      { required: true, message: '初始密码不能为空', trigger: 'blur' },
      { min: 8, message: '密码长度不能少于8位', trigger: 'blur' }
    ],
    nickName: [{ required: true, message: '姓名不能为空', trigger: 'blur' }],
    email: [
      {
        required: true,
        message: '邮箱不能为空',
        trigger: 'blur'
      },
      {
        required: true,
        type: 'email',
        message: '请输入正确的邮箱地址',
        trigger: 'blur'
      }
    ],
    tel: [
      {
        required: true,
        message: '手机号不能为空',
        trigger: 'blur'
      },
      {
        pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
        message: '请输入正确的手机号码',
        trigger: 'blur'
      }
    ],
    idnumber: [
      {
        required: true,
        message: '身份证号不能为空',
        trigger: 'blur'
      },
      {
        pattern: /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/,
        message: '请输入正确的身份证号',
        trigger: 'blur'
      }
    ],
    officenumber: [
      {
        required: true,
        message: '办公电话不能为空',
        trigger: 'blur'
      },
      {
        pattern: /^(\d{3,4}-)?\d{7,8}$/,
        message: '请输入正确的办公电话格式，如：0312-5079484',
        trigger: 'blur'
      }
    ]
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询用户列表 */
function getList() {
  listUser(queryParams.value)
    .then((res) => {
      userList.value = res.data.result
      total.value = res.data.totalNum
    })
    .catch(() => {
      return
    })
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryRef')
  handleQuery()
}
/** 删除按钮操作 */
function handleDelete(row) {
  const userIds = row.id
  proxy.$modal
    .confirm({ content: '是否确认删除登录账号为"' + row.userName + '"的数据项？' })
    .then(function () {
      return delUser({ id: userIds })
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}
/** 导出按钮操作 */
function handleExport() {
  proxy.$modal
    .confirm('是否确认导出所有用户数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    .then(async () => {
      await exportUser(queryParams.value)
    })
}
/** 用户状态修改  */
async function handleStatusChange(row) {
  const text = row.status == 0 ? '启用' : '停用'
  try {
    await ElMessageBox.confirm(`确认要${text} "${row.nickName}" 用户吗?`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
  } catch (error) {
    return row.status = row.status == 0 ? 1 : 0
  }
  try {
    await changeUserStatus(row.userId, row.status)
    proxy.$modal.msgSuccess('操作成功')
  } catch (error) {
    return
  }
}
/** 生成随机密码 */
function generatePassword() {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz'
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numbers = '0123456789'
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'

  let password = ''

  // 确保每种字符类型至少有一个
  password += lowercase[Math.floor(Math.random() * lowercase.length)]
  password += uppercase[Math.floor(Math.random() * uppercase.length)]
  password += numbers[Math.floor(Math.random() * numbers.length)]
  password += symbols[Math.floor(Math.random() * symbols.length)]

  // 填充剩余4位，从所有字符中随机选择
  const allChars = lowercase + uppercase + numbers + symbols
  for (let i = 0; i < 4; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)]
  }

  // 打乱密码字符顺序
  return password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('')
}

/** 重置密码按钮操作 */
function handleResetPwd(row) {
  const defaultPassword = generatePassword()
  proxy
    .$prompt('请输入"' + row.userName + '"的新密码', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      closeOnClickModal: false,
      inputPattern: /^.{5,20}$/,
      inputErrorMessage: '用户密码长度必须介于 5 和 20 之间',
      inputValue: defaultPassword
    })
    .then(({ value }) => {
      resetUserPwd(row.userId, value).then((response) => {
        proxy.$modal.msgSuccess('修改成功，新密码是：' + value)
      })
    })
    .catch(() => {})
}
/** 选择条数  */
function handleSelectionChange(selection) {
  ids.value = selection.map((item) => item.userId)
  single.value = selection.length != 1
  multiple.value = !selection.length
}

/** 取消按钮 */
function cancel() {
  open.value = false
  form.value = {}
  userRef.value.resetFields()
}
/** 新增按钮操作 */
function handleAdd() {
  isDialogTitle.value = 0
  open.value = true
  title.value = '添加用户'
  form.value = {
    password: generatePassword()
  }
}
/** 修改按钮操作 */
function handleUpdate(row) {
  form.value = { ...row }
  isDialogTitle.value = 1
  open.value = true
  title.value = '修改用户'
}
/** 提交按钮 */
function submitForm() {
  if (userRef.value) {
    userRef.value.validate((valid) => {
      if (valid) {
        if (isDialogTitle.value == 1) {
          updateUser(form.value).then((response) => {
            proxy.$modal.msgSuccess('修改成功')
            open.value = false
            getList()
          })
        } else {
          addUser(form.value).then((response) => {
            if (response.code == 200) {
              proxy.$modal.msgSuccess('新增成功')
              open.value = false
              getList()
            } else {
              open.value = false
              proxy.$modal.msgError(response.msg)
            }
          })
        }
      }
    })
  }
}
function checkSelectable(row) {
  return row.userId != 1 ? true : false
}
function getUserInfo() {
  getInfo()
    .then((res) => {
      const {
        code,
        data: { user }
      } = res
      if (code == 200 && !user.isCompleteinfo && user.userType == 4) {
        ElMessageBox.confirm('您的学校信息不完整，您需要进一步完善学校基本信息。', '信息完善提醒', {
          confirmButtonText: '确定',
          type: 'warning',
          showCancelButton: false,
          showClose: false,
          closeOnClickModal: false
        })
          .then(() => {
            router.push('/user/profile')
          })
          .catch(() => {
            return
          })
      }
    })
    .catch(() => {
      return
    })
}
onMounted(() => {
  getUserInfo()
  getList()
})
</script>
<style scoped>
.avatar {
  width: 40px;
}
</style>
