<template>
  <div class="app-container">
    <el-form :model="queryParams" label-position="right" inline ref="queryRef" v-show="showSearch" @submit.prevent>
      <el-form-item>
        <el-radio-group v-model="queryParams.status" @change="handleQuery()">
          <el-radio-button value="">全部</el-radio-button>
          <el-radio-button v-for="item in options.statusOptions" :key="item.value" :value="item.value">
            {{ item.label }}
          </el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="学科名" prop="name">
        <el-input v-model="queryParams.name" placeholder="请输入学科名" />
      </el-form-item>
      <el-form-item>
        <el-button icon="search" type="primary" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" size="small" v-hasPermi="['platform:subjects:add']" plain icon="plus"
          @click="handleAdd">
          {{ $t('btn.add') }}
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="info" size="small" plain icon="sort" @click="toggleExpandAll">展开/折叠</el-button>
      </el-col>

      <el-col :span="1.5">
        <el-button type="warning" size="small" plain icon="download" @click="handleExport"
          v-hasPermi="['platform:subjects:export']">
          {{ $t('btn.export') }}
        </el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <!-- 数据区域 -->
    <el-table v-if="refreshTable" stripe :data="dataList" v-loading="loading" ref="tableRef" highlight-current-row
      @sort-change="sortChange" @selection-change="handleSelectionChange" :default-expand-all="isExpandAll"
      row-key="subjectsId" :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
      <el-table-column type="selection" width="50" />
      <el-table-column prop="name" label="学科名" :show-overflow-tooltip="true" />
      <el-table-column prop="codeNum" label="编码" :show-overflow-tooltip="true" />
      <el-table-column prop="parentId" label="父级id" align="center" />
      <el-table-column prop="createTime" label="添加时间" align="center" :show-overflow-tooltip="true" />
      <el-table-column prop="orderNum" label="排序" sortable align="center">
        <template #default="scope">
          <span v-show="editIndex != scope.row.subjectsId" @click="editCurrRow(scope.row.subjectsId)">{{
            scope.row.orderNum }}</span>
          <el-input :ref="setColumnsRef" v-show="editIndex == scope.row.subjectsId" v-model="scope.row.orderNum"
            @blur="handleChangeSort(scope.row)"></el-input>
        </template>
      </el-table-column>
      <el-table-column prop="isEnabled" label="状态" align="center">
        <template #default="{ row }">
          <el-tag disable-transitions :type="row.isEnabled ? 'success' : 'danger'">
            {{ row.isEnabled ? "正常" : "停用" }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="140">
        <template #default="scope">
          <el-button size="small" type="primary" link icon="edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['platform:subjects:edit']">
            {{ $t('btn.edit') }}
          </el-button>
          <el-button size="small" type="danger" link icon="delete" @click="handleDelete(scope.row)"
            v-hasPermi="['platform:subjects:remove']">
            {{ $t('btn.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :title="title" :lock-scroll="false" v-model="open" width="90%">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-row :gutter="20">
          <el-col :lg="24">
            <el-form-item label="父级id" prop="parentId">
              <el-cascader class="w100" :options="dataList"
                :props="{ checkStrictly: true, value: 'subjectsId', label: 'name', emitPath: false }"
                placeholder="请选择上级学科" clearable v-model="form.parentId">
                <template #default="{ node, data }">
                  <span>{{ data.name }}</span>
                  <span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
                </template>
              </el-cascader>
            </el-form-item>
          </el-col>

          <el-col :lg="24">
            <el-form-item label="学科名" prop="name">
              <el-input v-model="form.name" placeholder="请输入学科名" />
            </el-form-item>
          </el-col>

          <el-col :lg="24">
            <el-form-item label="编码" prop="codeNum">
              <el-input v-model="form.codeNum" placeholder="请输入编码" />
            </el-form-item>
          </el-col>
          <el-col :lg="24">
            <el-form-item label="排序" prop="orderNum">
              <el-input-number v-model="form.orderNum" placeholder="请输入排序值" />
            </el-form-item>
          </el-col>
          <el-col :lg="24">
            <el-form-item label="状态" prop="isEnabled">
              <el-switch v-model="form.isEnabled"></el-switch>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="default" @click="cancel">{{ $t('btn.cancel') }}</el-button>
          <el-button type="primary" @click="submitForm">{{ $t('btn.submit') }}</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script setup name="platformsubjects">
import { treelistSubjects, addSubjects, delSubjects, updateSubjects, getSubjects, changeSort } from '@/api/platform/subjects.js'

const { proxy } = getCurrentInstance()
// 是否展开，默认全部折叠
const isExpandAll = ref(false)
const refreshTable = ref(true)
//展开/折叠操作
function toggleExpandAll() {
  refreshTable.value = false
  isExpandAll.value = !isExpandAll.value
  nextTick(() => {
    refreshTable.value = true
  })
}

// 选中subjectsId数组数组
const ids = ref([])
// 非单选禁用
const single = ref(true)
// 非多个禁用
const multiple = ref(true)
// 遮罩层
const loading = ref(false)
// 显示搜索条件
const showSearch = ref(true)
// 查询参数
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  sort: undefined,
  sortType: undefined,
  status: ''
})
// 弹出层标题
const title = ref('')
// 操作类型 1、add 2、edit
const opertype = ref(0)
// 是否显示弹出层
const open = ref(false)
// 表单参数
const state = reactive({
  form: {},
  rules: {
    name: [{ required: true, message: '学科名不能为空', trigger: 'blur' }],
  },
  options: {
    statusOptions: [
      { label: '显示', value: '1' },
      { label: '隐藏', value: '0', listClass: 'danger' }
    ]
  }
})

const { form, rules, options } = toRefs(state)

const dataList = ref([])
const queryRef = ref()
const formRef = ref()

function getList() {
  loading.value = true
  treelistSubjects(queryParams).then((res) => {
    if (res.code == 200) {
      dataList.value = res.data
      loading.value = false
    }
  })
}

// 关闭dialog
function cancel() {
  open.value = false
  reset()
}

// 重置表单
function reset() {
  form.value = {
    name: undefined,
    parentId: 0,
    icon: '',
    orderNum: 9999,
    isEnabled: 0
  }
  proxy.resetForm('formRef')
}

// 查询
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}

// 添加
function handleAdd() {
  reset()
  open.value = true
  title.value = '添加'
  opertype.value = 1
  if (queryParams.subjectsType) {
    form.value.subjectsType = parseInt(queryParams.subjectsType)
  }
}

// 删除按钮操作
function handleDelete(row) {
  const Ids = row.subjectsId || ids.value

  proxy
    .$confirm('是否确认删除参数编号为"' + Ids + '"的数据项？')
    .then(function () {
      return delSubjects(Ids)
    })
    .then(() => {
      handleQuery()
      proxy.$modal.msgSuccess('删除成功')
    })
}

// 修改按钮操作
function handleUpdate(row) {
  reset()
  const id = row.subjectsId || ids.value
  getSubjects(id).then((res) => {
    const { code, data } = res
    if (code == 200) {
      open.value = true
      title.value = '修改数据'
      opertype.value = 2

      form.value = {
        ...data
      }
    }
  })
}

// 表单提交
function submitForm() {
  proxy.$refs['formRef'].validate((valid) => {
    if (valid) {
      if (form.value.subjectsId != undefined && opertype.value === 2) {
        updateSubjects(form.value).then((res) => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addSubjects(form.value).then((res) => {
          proxy.$modal.msgSuccess('新增成功')
          open.value = false
          getList()
        })
      }
    }
  })
}

// 重置查询操作
function resetQuery() {
  proxy.resetForm('queryRef')
  handleQuery()
}
// 导出按钮操作
function handleExport() {
  proxy
    .$confirm('是否确认导出所有据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    .then(async () => {
      await proxy.downFile('/platform/subjects/export', { ...queryParams })
    })
}

// 多选框选中数据
function handleSelectionChange(selection) {
  ids.value = selection.map((item) => item.subjectsId)
  single.value = selection.length != 1
  multiple.value = !selection.length
}

// 自定义排序
function sortChange(column) {
  if (column.prop == null || column.order == null) {
    queryParams.sort = undefined
    queryParams.sortType = undefined
  } else {
    queryParams.sort = column.prop
    queryParams.sortType = column.order
  }

  handleQuery()
}

// 动态ref设置值
const columnRefs = ref([])
const setColumnsRef = (el) => {
  if (el) {
    columnRefs.value.push(el)
  }
}
const editIndex = ref(-1)
// 显示编辑排序
function editCurrRow(rowId) {
  editIndex.value = rowId

  setTimeout(() => {
    columnRefs.value[rowId].focus()
  }, 100)
}
// 保存排序
function handleChangeSort(info) {
  editIndex.value = -1
  proxy
    .$confirm('是否保存数据?')
    .then(function () {
      return changeSort({ value: info.orderNum, id: info.subjectsId })
    })
    .then(() => {
      handleQuery()

      proxy.$modal.msgSuccess('修改成功')
    })
    .catch(() => {
      handleQuery()
    })
}

handleQuery()
</script>
